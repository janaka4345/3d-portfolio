import {
    namespaceSvgIds,
    type CaseStudyDiagram,
    type CoverImage,
} from "@/lib/portfolio"

interface CaseStudyGalleryProps {
    screenshots?: readonly CoverImage[]
    diagrams: readonly CaseStudyDiagram[]
}

export function CaseStudyGallery({
    screenshots,
    diagrams,
}: CaseStudyGalleryProps) {
    const hasScreenshots = screenshots && screenshots.length > 0
    const hasDiagrams = diagrams.length > 0

    if (!hasScreenshots && !hasDiagrams) {
        return null
    }

    const totalSlides = hasScreenshots ? screenshots.length : diagrams.length

    return (
        <section
            aria-label="Architecture and visual gallery"
            className="mx-auto max-w-5xl px-6 pt-10"
        >
            <div className="mb-3 flex items-center justify-between gap-2">
                <h2 className="portfolio-heading text-sm font-semibold uppercase tracking-wider text-slate-400">
                    {hasScreenshots ? "Product & UI Gallery" : "Architecture Blueprints"}
                </h2>
                <span className="text-xs text-slate-400">
                    {totalSlides} {totalSlides === 1 ? "slide" : "slides"} · Scroll horizontally
                </span>
            </div>

            <div className="portfolio-gallery">
                {hasScreenshots
                    ? screenshots.map((shot, index) => (
                          <figure
                              key={shot.src}
                              className="portfolio-gallery-slide overflow-hidden rounded-2xl border border-slate-800 bg-[#111827] p-3"
                          >
                              <div className="overflow-hidden rounded-xl bg-[#090D16]">
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                      src={shot.src}
                                      alt={shot.alt}
                                      width={shot.width}
                                      height={shot.height}
                                      loading={index === 0 ? "eager" : "lazy"}
                                      fetchPriority={index === 0 ? "high" : "auto"}
                                      className="h-auto w-full object-cover"
                                  />
                              </div>
                              <figcaption className="mt-2.5 px-1 text-xs text-slate-300">
                                  {shot.alt}
                              </figcaption>
                          </figure>
                      ))
                    : diagrams.map((diagram, index) => (
                          <figure
                              key={diagram.id}
                              className="portfolio-gallery-slide overflow-hidden rounded-2xl border border-slate-800 bg-[#111827] p-4"
                          >
                              <div className="mb-2 flex items-center justify-between gap-2">
                                  <span className="portfolio-heading text-xs font-semibold text-sky-300">
                                      0{index + 1} · {diagram.title}
                                  </span>
                                  <span className="text-[11px] text-slate-400">
                                      {diagram.width} × {diagram.height}
                                  </span>
                              </div>
                              <div
                                  className="portfolio-svg-frame overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A] p-2"
                                  dangerouslySetInnerHTML={{
                                      __html: namespaceSvgIds(
                                          diagram.svg,
                                          `gallery-${diagram.id}`
                                      ),
                                  }}
                              />
                              {diagram.caption && (
                                  <figcaption className="mt-2.5 text-xs leading-relaxed text-slate-400">
                                      {diagram.caption}
                                  </figcaption>
                              )}
                          </figure>
                      ))}
            </div>
        </section>
    )
}
