import crypto from "node:crypto"
import fs from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"

export const DEFAULT_SCAN_DIRS = ["content", "app", "components", "public"]
export const DEFAULT_BLOCKLIST_REL_PATH = path.join(
  ".scratch",
  "static-portfolio",
  "redaction-blocklist.txt"
)
export const MAX_NGRAM_SIZE = 4

const TEXT_EXTENSIONS = new Set([
  ".md",
  ".mdx",
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".json",
  ".svg",
  ".html",
  ".css",
  ".txt",
  ".xml",
  ".yml",
  ".yaml",
])

/**
 * Committed SHA-256 hashes of normalized Redaction Watchlist terms
 * (space-separated token forms and compact forms).
 * Zero plaintext forbidden identifiers are stored in this file.
 */
export const FORBIDDEN_TERM_HASHES = new Set([
  "047a87233c741503b5cee205a039efa6e6ffdc1ef8b61655381915e31867d64c",
  "04bdbf317403b581a2b76389f2da5c525896fb6acb1ef778861fd54a088dc327",
  "0832df22bfb060d436d3dc99dd4bf3d18212e1264dc3a32a8c4a65950cb139f5",
  "09fbef6317fd6f9a6aa46f9420ad26d10f62019b7a9ca9d92a79876c775acfe0",
  "10bee003416a36b5cc91c1839be2a8339ecdfa584bb5bd2ba1d01d1ad74fe98a",
  "119f24dbea110749d6fa206ff24c76187acc4feced314832cf50236ed3defb4f",
  "166a5927ec7a30ab445a8ea39358c6f6b588eaa5484617061660fddb66956a8f",
  "1a561b3c16434ff92e98910184daee397c93012d2abde89e2bfd6d47d32e5f4a",
  "1b806479fcb79c21738887238b6ec18e684d9611ab90f013cdbe6b1cb999c5e2",
  "1baa737edce201c55adef76d25a12938464fdfa14876a6fb0b2b0226410882ca",
  "22c36020653f0f99153b8057572c59c2dcc0f715d148c6e07136610d650d6ac8",
  "23e34c16342bcc3b839bf06afc1306804ba37ab59c8fbc3362d301bf945aaecb",
  "2628ba11c7030c336230b08212bf7a1ebf886603afcfd0a92a2db2cb015a14d8",
  "2651f31468e778eb773cfa23d22217e02f6e070e9205864872c93fd910143345",
  "2a853afe4707dff16f034d0779f031ba7ae4d049846f6c70a15c21e60c29163f",
  "2adf2019ebe2046aa3c7d43555dd3468aef74273f9ab67aef1ee72c7646ed261",
  "2c48af8ca142d0a060a27a9947fb400c7283f0ff40b8e4c99c4b027be35c0757",
  "2e06906c883216d44bddaef40ce4e53ee4f72c46586c746702a08e2978e14682",
  "2f88d6e249b6820322e5f2e70e17a6c4c7e7decfc15f821dad54a3b295af7099",
  "354d86b8d6238e15e092c5badbec416c3b43e4e4b57bb3d8b5914eed094684b7",
  "377b7d19888c1c88fb73bc8136c0c38a49f1921b5fe7f589881d3a36efa164cf",
  "39ecd45eda7fd1a8ccbb344f146fe4685b1fb5745628c63e6d070451110b9183",
  "435bcd05c4cfdfcc5d8af7fdc521679fa6848eb8d9806032b35dfd5aab1bc7aa",
  "441d77cdbe19bfd0c1a3ef2b5f4de4d5e79c3ad29ba89f50025fd7e85be31a69",
  "44328c478726c54e03bb174eb19ad3dfb51c444332816f790a83e5ffef08a1ba",
  "45782c2794dc439b02a3e21468176320a2da1e4ccd9c9b5799b10728b01cc129",
  "479536b7e4e2162d43232a28bad57a046d58b03aac0505d04e71fae64a067100",
  "4c1307103304fc7393af30ade6d74fb3235431163f169d2d8fa623c105303f1b",
  "4f37e322c5aaae251d1c081a83c93065cb41480683cea9c245621e70dd31415a",
  "5501a8b99b6ab67c8bdef6a2d0f0ff3f31207f734332282e81b18cb66c0f4a6a",
  "5d674e429c15ad5d6e0da7af24bf0b408cd101de15332cb7856f36959856e988",
  "60990e63835c3825a720db4a850373fbc3d27f517a759a09bbd43cb661fee0b7",
  "628a272be4ce3f0aedc1a07f85173498e720ccbfe63eeb589a18bebf2e71c5e1",
  "6315790f04fc79413186cc05235da756e5e710950caaa355a89da6bfd366e917",
  "67edb68dd037e4da922676d96bb0ad6771c910e37d6c83106c13ec62fa7f6997",
  "68d3a344176e72b74ae7fb1edbaab615a1d2d8544b72d1ebedeacf601fa67d43",
  "6a0273c6d798d19d0c301c2f18902bdc998ddf349a0b6112c03b7bf9c896352e",
  "705d782a1816af7cbf0c2c1b375221c35d62bcd1b1d3a818437a4be4431b2271",
  "7258a1bc33ecab5d4a87c0e7d981ed4ef3dfaaab5255b39b0763b6002aab9547",
  "7547c8ae13840b8270e128141f04ee725b019d7ce16c8fafeec745d455ff3ec4",
  "756577ba879139ec1f96e7bc1123c2c9218bd96e470dcdee90fdf746ede69aaa",
  "79c400b1fca85c2f03b8ea4fdc500ee1c64d3e2913775babcb7ffa1e3df0b535",
  "7df4aaa58222317311b7c52f716c46b9e380c36106f2b4c25b9c519a34d36265",
  "7e542b79b010ebc764c23dca16d8c30c73d285d129acdd3c18d8584dba3bd159",
  "81859055b06562b47a36ca6418c2ecd3e9c0e3ea22b2f2a80bde1b7d7a4665b0",
  "81de2f895ea7263ee89ab0d2906b7a84ec62977fcbf2566897cab5ed5811ed1c",
  "83006e564123c0d0d1d55c1369e15e0b0a6519ebe3aceba90a423403dc59381f",
  "840d22d4ca106a4d0bb85c90380e2ff4d11ce39c0ff2c151dbd1a1897017251d",
  "88a8adc402aa52337cce6a478a2d5ae69533efddd13bcaae875feb15a519f67b",
  "8910f87647b3aad087c866986443a73e4c876b9df9a5695a37bbb18903f88bad",
  "8aba8b214e845344af1a8cdaf4c010c4b7d9cc39a77dd861f264a072ab8a1a6a",
  "914db453f71afbfd8082a5dedf4fb1c8aedea184f67d8e4ddc71670312d642ae",
  "9d9be952d4a5cf433454b76a13120985e0cb0808931575484c83beed212493bd",
  "9e3589e896fd277f5d23727f23ec1a65bfee0762afce8fea97bb0785141e86c7",
  "9e802c75e2ca2816920c9ffbf161ac7cc89ad872cff0d840391dfc5a7647ae32",
  "9eec57ef1db59af0780be65489bcfab6a876e53adfca7e3462fb01da01098bf1",
  "9ef1c745014820ee3c09b7d239a12a95c51f2482da31a1627b0da80a93045e07",
  "a15d3f09456f7e2443e139b61285b9a04c442dcc19ee36a4a552ac2ef856ff7e",
  "a1adb7785fcd3d033ed068b8f45d22a68b9b1523226e72ef803885867a75dd3e",
  "a3ffae735824c5797b9ece4bc238742af42c6eae16917e63cd86f6ea8b3626d8",
  "a9d8f8171de41e8382a3694b11b52ef4a67f9382a614762631a3a1c7da8727fa",
  "ac6eec47694af92eea8ecf7336a45aa12bcb75e1c1f3262ed5db73807fd39076",
  "ac797f0c02281c1371595d59f18e0a537185d75e7b50ee0cb93b1698b44de690",
  "ae629e1b8ce62358b744ad39bb8367958f0ba5fbc925655e56185e7d8c05eeb0",
  "b4728126dcc07f9e893f33f3867339fdebdf688dcf7aba2514f5f957cc19b9ec",
  "b608ae69d4156eb626154022dbcc336b9ef74b1b9da83d1f5f6754796b48bce9",
  "b69c28d13bb9c6fa22ddfa0342da173ee2008f79dc8d67f535b435cdb647e036",
  "bb6bc0d00ff8a5ceb93279c521643fb0e20dabcc4d3f234618bc7548b6338d44",
  "bd1658f57f2c226797aad6353d89cf1d64c57c8bc7e9920ac9f00da784cad7a6",
  "bdda77fe7ad6b7a5c00907122fcd878d06a4c7f0f6a6aa1c0988060cd0c57793",
  "c47a58e12937ba7dd647290dcf599e5731801b4274acc462f202d59cffdb78bf",
  "c59ad9abca51d6e293526215cbbbc836ac69443bdfdc2d8339f63d7c9ce9fddd",
  "c5ad3b639283b9b759463c5d96714c2bc2e3eeba218ba10980dc3c5289a28b3c",
  "ccedb0433c20263ce3bc83594e9e6cbf181392b90439cd4878e7bbe7731ddf29",
  "cd24d6437bbf8e79d164e9e08df5e33563dbb8550601deca88f7600c08b2030b",
  "cdb3218513a3a28ef8086d9c09e753ce49ae4b9927ccd1e6efad6aa2b535babb",
  "ced867b62cb3fdb30c66ed6f5b6b14009b83faccfc173ca648b899adabf037cd",
  "d272bb19da5ff9024c7a6f323d49870ff14421ec063200886e0a2f9fe055c7e0",
  "d4e61e07d199dcdd4bca9a3b60261a0b67103432e3550c6a574725d0cb0f6153",
  "ddfa9091de0b442fc3b49baa7cb7a5beaee48e0607a5de5a6a7f9331c610ee9e",
  "dfbea640f2a4f181777b8f1ca9af5f48285796dadd12390760eff4a38bebbda8",
  "e1cb27a9742796569024b75c8c7c438185e8441a455f1479c415bfc6ad5122ae",
  "e8b118b43aadb903a58dbc7b9028e651a5d863d79cc1bf6c595a96db546c7b09",
  "e9c1bfc0911ce187616fab0fff6b75a6b6db1088375a8e9dae5892cdf87b194a",
  "f24c1d6c4a058d82eac579fa76c54624310b88e00ceabe8af9516e3d92069e75",
  "f64e661c83064ef2e60874ab8fcd6552c961ce00338b3aa48b0af325673e9cda",
  "f815dff6b32cc63312d731737aa5249f71072a9ac404ac3fe4109cac30dbd1ed",
  "f8996cad86d9a937af3b5637f097bb0e1570e909094b0a95b0155d2b63967105",
  "fabc1f0b91f223681021b69cb6a2d353e8203c2d8f92639146c52035c24c8133",
])

export function sha256Hex(value) {
  return crypto.createHash("sha256").update(value, "utf8").digest("hex")
}

export function normalizeToTokens(text) {
  return text
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
}

function collectFiles(dirPath, files = []) {
  if (!fs.existsSync(dirPath)) {
    return files
  }

  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const fullPath = path.join(dirPath, entry.name)
    if (entry.isDirectory()) {
      collectFiles(fullPath, files)
    } else if (entry.isFile()) {
      files.push(fullPath)
    }
  }
  return files
}

function findHashMatchesInTokenStream(tokenEntries, hashSet, maxNgram) {
  const matches = []
  const seen = new Set()

  for (let i = 0; i < tokenEntries.length; i++) {
    let phrase = ""
    const limit = Math.min(maxNgram, tokenEntries.length - i)
    for (let n = 0; n < limit; n++) {
      phrase = n === 0 ? tokenEntries[i].token : `${phrase} ${tokenEntries[i + n].token}`
      const digest = sha256Hex(phrase)
      if (hashSet.has(digest)) {
        const line = tokenEntries[i].line
        const key = `${line ?? "path"}:${digest}`
        if (!seen.has(key)) {
          seen.add(key)
          matches.push({ line, hash: digest })
        }
      }
    }
  }

  return matches
}

function escapeRegExp(literal) {
  return literal.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

export function parseBlocklist(content) {
  const rules = []
  const lines = content.split(/\r?\n/)

  for (const rawLine of lines) {
    const trimmed = rawLine.trim()
    if (!trimmed || trimmed.startsWith("#")) {
      continue
    }

    const regexMatch = /^\/(.+)\/([dgimsuvy]*)$/.exec(trimmed)
    if (regexMatch) {
      const [, pattern, rawFlags] = regexMatch
      const cleanFlags = rawFlags.replace(/[gy]/g, "")
      const flags = cleanFlags.includes("i") ? cleanFlags : `${cleanFlags}i`
      rules.push({ raw: trimmed, regex: new RegExp(pattern, flags) })
    } else {
      rules.push({ raw: trimmed, regex: new RegExp(escapeRegExp(trimmed), "i") })
    }
  }

  return rules
}

function recordFindings(findings, { file, scope, tokenEntries, blocklistLines, hashSet, maxNgram, localRules }) {
  for (const { line, hash } of findHashMatchesInTokenStream(tokenEntries, hashSet, maxNgram)) {
    findings.push({
      file,
      line,
      source: `sha256-${scope}`,
      detail: `sha256:${hash.slice(0, 12)}`,
    })
  }

  if (localRules.length === 0) {
    return
  }

  const matchedRules = new Set()
  for (const { line, text } of blocklistLines) {
    for (const rule of localRules) {
      if (rule.regex.test(text)) {
        matchedRules.add(rule.raw)
        findings.push({
          file,
          line,
          source: `local-blocklist-${scope}`,
          detail: rule.raw,
        })
      }
    }
  }

  if (blocklistLines.length > 1) {
    const joined = blocklistLines.map((entry) => entry.text).join(" ")
    for (const rule of localRules) {
      if (!matchedRules.has(rule.raw) && rule.regex.test(joined)) {
        findings.push({
          file,
          line: null,
          source: `local-blocklist-${scope}`,
          detail: rule.raw,
        })
      }
    }
  }
}

export function verifyAnonymization(options = {}) {
  const rootDir = options.rootDir ?? process.cwd()
  const scanDirs = options.scanDirs ?? DEFAULT_SCAN_DIRS
  const hashSet = options.hashSet ?? FORBIDDEN_TERM_HASHES
  const maxNgram = options.maxNgram ?? MAX_NGRAM_SIZE
  const blocklistPath =
    options.blocklistPath ?? path.join(rootDir, DEFAULT_BLOCKLIST_REL_PATH)

  let localRules = []
  let localBlocklistLoaded = false
  if (blocklistPath && fs.existsSync(blocklistPath)) {
    localRules = parseBlocklist(fs.readFileSync(blocklistPath, "utf8"))
    localBlocklistLoaded = true
  }

  const files = []
  for (const dir of scanDirs) {
    collectFiles(path.join(rootDir, dir), files)
  }

  const findings = []

  for (const fullPath of files) {
    const relPath = path.relative(rootDir, fullPath).replaceAll("\\", "/")

    recordFindings(findings, {
      file: relPath,
      scope: "path",
      tokenEntries: normalizeToTokens(relPath).map((token) => ({ token, line: null })),
      blocklistLines: [{ line: null, text: relPath }],
      hashSet,
      maxNgram,
      localRules,
    })

    const ext = path.extname(fullPath).toLowerCase()
    if (!TEXT_EXTENSIONS.has(ext)) {
      continue
    }

    const lines = fs.readFileSync(fullPath, "utf8").split(/\r?\n/)
    const tokenEntries = []
    const blocklistLines = []
    for (let index = 0; index < lines.length; index++) {
      const lineNumber = index + 1
      const text = lines[index]
      blocklistLines.push({ line: lineNumber, text })
      for (const token of normalizeToTokens(text)) {
        tokenEntries.push({ token, line: lineNumber })
      }
    }

    recordFindings(findings, {
      file: relPath,
      scope: "content",
      tokenEntries,
      blocklistLines,
      hashSet,
      maxNgram,
      localRules,
    })
  }

  return {
    ok: findings.length === 0,
    scannedFiles: files.length,
    localBlocklistLoaded,
    findings,
  }
}

function isMainModule() {
  if (!process.argv[1]) return false
  return import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
}

if (isMainModule()) {
  const result = verifyAnonymization()
  if (!result.ok) {
    console.error(
      `[verify:anonymization] FAILED: ${result.findings.length} match(es) across ${result.scannedFiles} scanned file(s):`
    )
    for (const f of result.findings) {
      const location = f.line ? `${f.file}:${f.line}` : f.file
      console.error(`  - ${location} [${f.source}] (${f.detail})`)
    }
    process.exitCode = 1
  } else {
    console.log(
      `[verify:anonymization] PASSED: 0 matches across ${result.scannedFiles} scanned file(s)` +
        (result.localBlocklistLoaded ? " (SHA-256 + local blocklist)." : " (SHA-256 only).")
    )
  }
}
