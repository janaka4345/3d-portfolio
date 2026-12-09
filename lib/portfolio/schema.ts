import { z } from "zod"
import {
    SKILL_PILLAR_IDS,
    SKILLS,
    type CanonicalSkill,
    type SkillPillarId,
} from "./taxonomy.ts"

export const DEFAULT_NDA_NOTICE =
    "Delivered in a commercial team environment; product name, client identifiers, and proprietary visuals are anonymized."

const SKILL_SET = new Set<string>(SKILLS)

const NonEmptyString = z.string().trim().min(1)

const SlugSchema = z
    .string()
    .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Slug must be lowercase kebab-case (a-z, 0-9, hyphens)"
    )

const SkillPillarIdSchema: z.ZodType<SkillPillarId> = z.enum(SKILL_PILLAR_IDS)

const CanonicalSkillSchema = z
    .string()
    .refine((val): val is CanonicalSkill => SKILL_SET.has(val), {
        message: "Skill must be a canonical version-free tag from SKILLS registry",
    })

export const ProjectHighlightSchema = z
    .object({
        label: NonEmptyString,
        value: NonEmptyString,
    })
    .strict()

export const CoverImageSchema = z
    .object({
        src: NonEmptyString,
        alt: NonEmptyString,
        width: z.number().int().positive(),
        height: z.number().int().positive(),
    })
    .strict()

function hasUniqueItems(values: readonly string[]): boolean {
    return new Set(values).size === values.length
}

const BaseFrontmatterFields = {
    slug: SlugSchema,
    title: NonEmptyString,
    tagline: NonEmptyString,
    summary: NonEmptyString,
    domain: NonEmptyString,
    role: NonEmptyString,
    teamContext: NonEmptyString,
    timeframe: NonEmptyString,
    order: z.number().int().min(1).max(10),
    featured: z.boolean(),
    pillars: z
        .array(SkillPillarIdSchema)
        .min(1)
        .max(4)
        .refine(hasUniqueItems, "pillars must not contain duplicates"),
    skills: z
        .array(CanonicalSkillSchema)
        .min(1)
        .refine(hasUniqueItems, "skills must not contain duplicates"),
    highlights: z.array(ProjectHighlightSchema).length(3),
}

export const OpenSourceProjectFrontmatterSchema = z
    .object({
        ...BaseFrontmatterFields,
        visibility: z.literal("open-source"),
        liveUrl: z
            .string()
            .url()
            .refine(
                (val) => val.startsWith("https://"),
                "liveUrl must use https://"
            ),
        liveUrlLabel: NonEmptyString.optional(),
        repoUrl: z
            .string()
            .url()
            .refine(
                (val) => val.startsWith("https://github.com/"),
                "repoUrl must be a https://github.com/ URL"
            ),
        coverImage: CoverImageSchema.optional(),
        screenshots: z.array(CoverImageSchema).optional(),
    })
    .strict()

export const AnonymizedProjectFrontmatterSchema = z
    .object({
        ...BaseFrontmatterFields,
        visibility: z.literal("anonymized"),
        ndaNotice: NonEmptyString.default(DEFAULT_NDA_NOTICE),
    })
    .strict()

export const ProjectFrontmatterSchema = z
    .discriminatedUnion("visibility", [
        OpenSourceProjectFrontmatterSchema,
        AnonymizedProjectFrontmatterSchema,
    ])
    .superRefine((data, ctx) => {
        const expectedFeatured = data.order <= 4
        if (data.featured !== expectedFeatured) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ["featured"],
                message: `featured must be ${expectedFeatured} when order is ${data.order} (orders 1..4 are featured)`,
            })
        }
    })

export type ProjectHighlight = z.infer<typeof ProjectHighlightSchema>
export type CoverImage = z.infer<typeof CoverImageSchema>
export type OpenSourceProjectFrontmatter = z.infer<
    typeof OpenSourceProjectFrontmatterSchema
>
export type AnonymizedProjectFrontmatter = z.infer<
    typeof AnonymizedProjectFrontmatterSchema
>
export type ProjectFrontmatter = z.infer<typeof ProjectFrontmatterSchema>

export function validateProjectFrontmatter(
    data: unknown,
    expectedSlug?: string
): ProjectFrontmatter {
    const parsed = ProjectFrontmatterSchema.parse(data)
    if (expectedSlug !== undefined && parsed.slug !== expectedSlug) {
        throw new Error(
            `Frontmatter slug "${parsed.slug}" does not match filename slug "${expectedSlug}"`
        )
    }
    return parsed
}

export function validateProjectCatalog(
    projects: readonly ProjectFrontmatter[]
): void {
    const seenSlugs = new Set<string>()
    const seenOrders = new Map<number, string>()

    for (const project of projects) {
        if (seenSlugs.has(project.slug)) {
            throw new Error(`Duplicate slug "${project.slug}" in portfolio catalog`)
        }
        seenSlugs.add(project.slug)

        const existingSlugForOrder = seenOrders.get(project.order)
        if (existingSlugForOrder !== undefined) {
            throw new Error(
                `Duplicate order ${project.order} shared by "${existingSlugForOrder}" and "${project.slug}"`
            )
        }
        seenOrders.set(project.order, project.slug)
    }
}
