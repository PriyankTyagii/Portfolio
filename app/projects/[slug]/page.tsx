import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react"
import Dock from "@/components/portfolio/Dock"
import SiteFooter from "@/components/portfolio/SiteFooter"
import { PROFILE, PROJECTS } from "@/components/portfolio/data"
import { PROJECT_DETAILS, getProjectDetail } from "@/components/portfolio/projectDetails"
import { SITE_URL } from "@/lib/site"

type Params = { params: { slug: string } }

export const dynamicParams = false

export function generateStaticParams() {
  return PROJECT_DETAILS.map((d) => ({ slug: d.slug }))
}

function load(slug: string) {
  const detail = getProjectDetail(slug)
  const project = detail && PROJECTS.find((p) => p.name === detail.name)
  if (!detail || !project) return null
  return { detail, project }
}

export function generateMetadata({ params }: Params): Metadata {
  const data = load(params.slug)
  if (!data) return {}
  const { detail, project } = data
  const description = `${detail.tagline} Built by Priyank Tyagi with ${project.tags.join(", ")}.`
  const path = `/projects/${detail.slug}`
  return {
    title: detail.seoTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${detail.seoTitle} | Priyank Tyagi`,
      description,
      type: "article",
      url: `${SITE_URL}${path}`,
      ...(project.thumb ? { images: [{ url: project.thumb, alt: `${project.name} screenshot` }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${detail.seoTitle} | Priyank Tyagi`,
      description,
      ...(project.thumb ? { images: [project.thumb] } : {}),
    },
  }
}

const buttonClass =
  "inline-flex items-center gap-1.5 rounded-lg border border-border bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900"

export default function ProjectPage({ params }: Params) {
  const data = load(params.slug)
  if (!data) notFound()
  const { detail, project } = data
  const link = "link" in project ? project.link : undefined

  const i = PROJECT_DETAILS.findIndex((d) => d.slug === detail.slug)
  const prev = PROJECT_DETAILS[(i - 1 + PROJECT_DETAILS.length) % PROJECT_DETAILS.length]
  const next = PROJECT_DETAILS[(i + 1) % PROJECT_DETAILS.length]
  const url = `${SITE_URL}/projects/${detail.slug}`

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        "@id": `${url}#project`,
        name: project.name,
        headline: detail.seoTitle,
        description: detail.tagline,
        url,
        codeRepository: project.github,
        ...(link ? { sameAs: link } : {}),
        ...(project.thumb ? { image: `${SITE_URL}${project.thumb}` } : {}),
        keywords: project.tags.join(", "),
        programmingLanguage: detail.stack.map((s) => s.tech).join(", "),
        author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: PROFILE.name, url: SITE_URL },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
          { "@type": "ListItem", position: 3, name: project.name, item: url },
        ],
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <main className="flex min-h-screen flex-col bg-background pb-16">
        <article className="max-w-3xl mx-auto px-6 w-full py-8 md:py-10 flex flex-col gap-8 pt-16 md:pt-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Link
              href="/projects"
              className="group/back inline-flex items-center gap-1.5 font-medium hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover/back:-translate-x-0.5" />
              All projects
            </Link>
          </nav>

          <header className="flex flex-col gap-3">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border px-2 py-0.5 text-[10px] font-semibold text-foreground">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: project.accent }} />
              {project.status}
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-heading">{project.name}</h1>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{detail.tagline}</p>
            <p className="text-xs text-muted-foreground">
              Built by{" "}
              <Link href="/" className="font-medium text-foreground hover:underline">
                {PROFILE.name}
              </Link>
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              {link && (
                <a href={link} target="_blank" rel="noreferrer" className={buttonClass}>
                  <ExternalLink className="h-3.5 w-3.5" />
                  Live app
                </a>
              )}
              <a href={project.github} target="_blank" rel="noreferrer" className={buttonClass}>
                <Github className="h-3.5 w-3.5" />
                Source code
              </a>
            </div>
          </header>

          {project.thumb && (
            <div className="overflow-hidden rounded-xl border border-border bg-zinc-100 dark:bg-zinc-900">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.thumb}
                alt={`${project.name} screenshot`}
                width={1280}
                height={720}
                fetchPriority="high"
                className="h-auto w-full object-cover"
              />
            </div>
          )}

          <section className="flex flex-col gap-3">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">The problem</h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{detail.problem}</p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">How it works</h2>
            <ol className="list-decimal pl-5 space-y-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {detail.how.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">Highlights</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {detail.highlights.map((h) => (
                <div key={h.title} className="rounded-xl border border-border bg-card p-4">
                  <h3 className="text-sm font-semibold text-foreground">{h.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{h.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">Tech stack</h2>
            <dl className="divide-y divide-border rounded-xl border border-border text-sm">
              {detail.stack.map((s) => (
                <div key={s.layer} className="flex flex-col gap-0.5 px-4 py-2.5 sm:flex-row sm:gap-4">
                  <dt className="font-medium text-foreground sm:w-40 shrink-0">{s.layer}</dt>
                  <dd className="text-muted-foreground">{s.tech}</dd>
                </div>
              ))}
            </dl>
          </section>

          <nav aria-label="More projects" className="flex justify-between gap-4 border-t border-border pt-6 text-sm">
            <Link href={`/projects/${prev.slug}`} className="group/p flex flex-col gap-0.5 text-muted-foreground hover:text-foreground">
              <span className="inline-flex items-center gap-1 text-xs">
                <ArrowLeft className="h-3 w-3" /> Previous
              </span>
              <span className="font-medium text-foreground">{prev.name}</span>
            </Link>
            <Link href={`/projects/${next.slug}`} className="flex flex-col items-end gap-0.5 text-muted-foreground hover:text-foreground">
              <span className="inline-flex items-center gap-1 text-xs">
                Next <ArrowRight className="h-3 w-3" />
              </span>
              <span className="font-medium text-foreground">{next.name}</span>
            </Link>
          </nav>
        </article>
        <SiteFooter />
      </main>
      <Dock />
    </>
  )
}
