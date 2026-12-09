import { afterEach, describe, it } from "node:test"
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import crypto from "node:crypto"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { verifyAnonymization } from "./verify-anonymization.mjs"

const SCRIPT_PATH = fileURLToPath(
  new URL("./verify-anonymization.mjs", import.meta.url)
)

function hashTerm(term) {
  return crypto.createHash("sha256").update(term, "utf8").digest("hex")
}

const tempDirs = []

function makeTempProject() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "anon-verifier-test-"))
  tempDirs.push(dir)
  return dir
}

function writeProjectFile(rootDir, relPath, content) {
  const fullPath = path.join(rootDir, relPath)
  fs.mkdirSync(path.dirname(fullPath), { recursive: true })
  fs.writeFileSync(fullPath, content, "utf8")
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop()
    fs.rmSync(dir, { recursive: true, force: true })
  }
})

describe("verifyAnonymization", () => {
  it("passes cleanly when no forbidden terms exist and local blocklist is absent", () => {
    const rootDir = makeTempProject()
    writeProjectFile(rootDir, "content/case-studies/sample.md", "# Clean Case Study\nNeutral architecture narrative.\n")
    writeProjectFile(rootDir, "app/portfolio/page.tsx", "export default function Page() { return <main>Portfolio</main> }\n")

    const hashSet = new Set([hashTerm("acme corp"), hashTerm("acmecorp")])
    const result = verifyAnonymization({
      rootDir,
      hashSet,
      blocklistPath: path.join(rootDir, ".scratch/static-portfolio/redaction-blocklist.txt"),
    })

    assert.equal(result.ok, true)
    assert.equal(result.scannedFiles, 2)
    assert.equal(result.localBlocklistLoaded, false)
    assert.deepEqual(result.findings, [])
  })

  it("catches casing, punctuation, camelCase, and URL slug variations via SHA-256 hashes", () => {
    const rootDir = makeTempProject()
    writeProjectFile(
      rootDir,
      "content/case-studies/platform.md",
      [
        "Clean intro line.",
        "Mentions ACME CORP in uppercase.",
        "Mentions sendToAcmeCorp in camelCase.",
        "Links to https://example.com/api/acme-corp/v1.",
        "Mentions acme_corp_service with underscores.",
      ].join("\n")
    )

    const hashSet = new Set([hashTerm("acme corp"), hashTerm("acmecorp")])
    const result = verifyAnonymization({
      rootDir,
      hashSet,
      blocklistPath: path.join(rootDir, "missing-blocklist.txt"),
    })

    assert.equal(result.ok, false)
    assert.deepEqual(
      result.findings.map((f) => f.line),
      [2, 3, 4, 5]
    )
    assert.ok(result.findings.every((f) => f.source === "sha256-content"))
  })

  it("catches forbidden terms in file paths and binary asset filenames under public/", () => {
    const rootDir = makeTempProject()
    const pngPath = path.join(rootDir, "public/images/acme-corp-diagram.png")
    fs.mkdirSync(path.dirname(pngPath), { recursive: true })
    fs.writeFileSync(pngPath, Buffer.from([0x89, 0x50, 0x4e, 0x47]))

    const hashSet = new Set([hashTerm("acme corp"), hashTerm("acmecorp")])
    const result = verifyAnonymization({
      rootDir,
      hashSet,
      blocklistPath: path.join(rootDir, "missing-blocklist.txt"),
    })

    assert.equal(result.ok, false)
    assert.equal(result.findings.length, 1)
    assert.equal(result.findings[0].file, "public/images/acme-corp-diagram.png")
    assert.equal(result.findings[0].line, null)
    assert.equal(result.findings[0].source, "sha256-path")
  })

  it("runs case-insensitive substring and regex checks when a local blocklist exists", () => {
    const rootDir = makeTempProject()
    const blocklistRel = ".scratch/static-portfolio/redaction-blocklist.txt"
    writeProjectFile(
      rootDir,
      blocklistRel,
      [
        "# Local blocklist comment",
        "",
        "secretclient",
        "/\\bxyz_\\d+/i",
      ].join("\n")
    )
    writeProjectFile(
      rootDir,
      "components/SecretClientBanner.tsx",
      [
        "export function Banner() {",
        "  return <div>Built for XYZ_42 workflow</div>",
        "}",
      ].join("\n")
    )

    const result = verifyAnonymization({
      rootDir,
      hashSet: new Set(),
      blocklistPath: path.join(rootDir, blocklistRel),
    })

    assert.equal(result.ok, false)
    assert.equal(result.localBlocklistLoaded, true)
    assert.equal(result.findings.length, 2)
    assert.equal(result.findings[0].source, "local-blocklist-path")
    assert.equal(result.findings[0].line, null)
    assert.equal(result.findings[1].source, "local-blocklist-content")
    assert.equal(result.findings[1].line, 2)
  })

  it("exits with code 0 on a clean repo and non-zero when CLI detects a forbidden term", () => {
    const rootDir = makeTempProject()
    writeProjectFile(rootDir, "app/page.tsx", "export default function Home() { return null }\n")

    const passRun = spawnSync(process.execPath, [SCRIPT_PATH], {
      cwd: rootDir,
      encoding: "utf8",
    })
    assert.equal(passRun.status, 0, passRun.stderr)

    writeProjectFile(
      rootDir,
      ".scratch/static-portfolio/redaction-blocklist.txt",
      "forbidden-temp-token\n"
    )
    writeProjectFile(
      rootDir,
      "content/case-studies/leak.md",
      "Accidental FORBIDDEN-TEMP-TOKEN leak.\n"
    )

    const failRun = spawnSync(process.execPath, [SCRIPT_PATH], {
      cwd: rootDir,
      encoding: "utf8",
    })
    assert.equal(failRun.status !== 0, true)
    assert.match(failRun.stderr, /content\/case-studies\/leak\.md:1/)
  })

  it("catches multi-word forbidden terms wrapped across line breaks and literal route paths in blocklists", () => {
    const rootDir = makeTempProject()
    const blocklistRel = ".scratch/static-portfolio/redaction-blocklist.txt"
    writeProjectFile(rootDir, blocklistRel, "/v1/internal-route\n")
    writeProjectFile(
      rootDir,
      "content/case-studies/wrapped.md",
      [
        "Delivered with acme",
        "corp engineering standards.",
        "Calls /v1/internal-route directly.",
      ].join("\n")
    )

    const result = verifyAnonymization({
      rootDir,
      hashSet: new Set([hashTerm("acme corp")]),
      blocklistPath: path.join(rootDir, blocklistRel),
    })

    assert.equal(result.ok, false)
    assert.equal(result.findings.length, 2)
    assert.equal(result.findings[0].source, "sha256-content")
    assert.equal(result.findings[0].line, 1)
    assert.equal(result.findings[1].source, "local-blocklist-content")
    assert.equal(result.findings[1].line, 3)
  })
})
