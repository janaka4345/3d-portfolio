export {
    getAllCaseStudies,
    getAllProjects,
    getAllProjectSlugs,
    getCaseStudyBySlug,
    type CaseStudyNeighbor,
    type CaseStudyWithNeighbors,
} from "./content.ts"
export {
    compileCaseStudyMarkdown,
    namespaceSvgIds,
    type CaseStudyDiagram,
    type CompiledCaseStudy,
    type TocItem,
} from "./markdown.ts"
export {
    AnonymizedProjectFrontmatterSchema,
    CoverImageSchema,
    DEFAULT_NDA_NOTICE,
    OpenSourceProjectFrontmatterSchema,
    ProjectFrontmatterSchema,
    ProjectHighlightSchema,
    validateProjectCatalog,
    validateProjectFrontmatter,
    type AnonymizedProjectFrontmatter,
    type CoverImage,
    type OpenSourceProjectFrontmatter,
    type ProjectFrontmatter,
    type ProjectHighlight,
} from "./schema.ts"
export {
    REQUIRED_CASE_STUDY_HEADINGS,
    SKILL_PILLAR_IDS,
    SKILL_PILLARS,
    SKILLS,
    SKILLS_BY_PILLAR,
    type CanonicalSkill,
    type SkillPillarDefinition,
    type SkillPillarId,
} from "./taxonomy.ts"
export {
    buildCaseStudyJsonLd,
    buildPortfolioJsonLd,
    buildSitemapEntries,
    PORTFOLIO_DESCRIPTION,
    PORTFOLIO_TITLE,
    serializeJsonLd,
    type JsonLdDocument,
    type PortfolioSitemapEntry,
} from "./seo.ts"
