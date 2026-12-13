import { buildSitemapEntries, getAllProjects } from "@/lib/portfolio"
import type { MetadataRoute } from "next"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const projects = await getAllProjects()
    return buildSitemapEntries(projects)
}
