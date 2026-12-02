import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import Dock from "./Dock"
import SiteFooter from "./SiteFooter"

export type LegalSection = {
  heading: string
  body: React.ReactNode
}

export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string
  updated: string
  intro: React.ReactNode
  sections: LegalSection[]
}) {
  return (
    <>
      <main className="flex min-h-screen flex-col bg-background pb-16">
        <article className="max-w-3xl mx-auto px-6 w-full py-8 md:py-10 flex flex-col gap-8 pt-16 md:pt-20">
          <Link
            href="/"
            className="group/back inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors w-fit"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover/back:-translate-x-0.5" />
            Back
          </Link>

          <header className="flex flex-col gap-1.5">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-heading">{title}</h1>
            <p className="text-xs text-muted-foreground">Last updated: {updated}</p>
          </header>

          <div className="text-sm leading-relaxed text-muted-foreground sm:text-base">{intro}</div>

          {sections.map((s, i) => (
            <section key={s.heading} className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                {i + 1}. {s.heading}
              </h2>
              <div className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_a]:text-foreground [&_a]:font-medium [&_a:hover]:underline [&_strong]:text-foreground [&_strong]:font-medium">
                {s.body}
              </div>
            </section>
          ))}
        </article>
        <SiteFooter />
      </main>
      <Dock />
    </>
  )
}
