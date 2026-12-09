import { Box, Github, Linkedin, Mail } from "lucide-react"

const CONTACT_EMAIL = "janakchamantha12@gmail.com"
const GITHUB_URL = "https://github.com/janaka4345"
const LINKEDIN_URL = "https://www.linkedin.com/in/janaka-kariyawasam1256"

export function PortfolioFooter() {
    return (
        <footer id="contact" className="mx-auto max-w-6xl px-6 pb-16 pt-12">
            <section className="rounded-2xl border border-slate-800 bg-gradient-to-r from-[#111827] to-[#0F172A] p-8">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                    <div className="max-w-xl">
                        <h2 className="portfolio-heading text-2xl font-bold text-white">
                            Building an AI system or scaling a full-stack platform?
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-slate-300">
                            Reach out directly via email or social links, or step into the
                            interactive 3D Experience to send a message through the contact form.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <a
                            href={`mailto:${CONTACT_EMAIL}`}
                            className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
                        >
                            <Mail className="h-4 w-4" aria-hidden="true" />
                            Email Directly
                        </a>
                        <a
                            href={GITHUB_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
                        >
                            <Github className="h-4 w-4" aria-hidden="true" />
                            GitHub
                        </a>
                        <a
                            href={LINKEDIN_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
                        >
                            <Linkedin className="h-4 w-4" aria-hidden="true" />
                            LinkedIn
                        </a>
                        {/* Plain <a> routes to the 3D Experience contact form without bundling form JS here */}
                        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                        <a
                            href="/"
                            className="inline-flex items-center gap-2 rounded-lg border border-sky-400/40 bg-sky-500/10 px-4 py-2.5 text-sm font-medium text-sky-300 transition hover:bg-sky-500/20 hover:text-white"
                        >
                            <Box className="h-4 w-4" aria-hidden="true" />
                            3D Contact Form
                        </a>
                    </div>
                </div>
            </section>

            <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-slate-800/80 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
                <p>Janaka Kariyawasam — Full-Stack, AI &amp; 3D Software Engineer</p>
                <p>{CONTACT_EMAIL}</p>
            </div>
        </footer>
    )
}
