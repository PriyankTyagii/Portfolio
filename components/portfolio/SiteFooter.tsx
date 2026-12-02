import Link from "next/link"
import { SOCIALS } from "./data"

const linkClass = "hover:underline hover:text-foreground transition-colors"

export default function SiteFooter() {
  const github = SOCIALS.find((s) => s.label === "GitHub")!.href
  const linkedin = SOCIALS.find((s) => s.label === "LinkedIn")!.href

  return (
    <footer className="max-w-3xl mx-auto px-6 w-full py-8 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border text-xs text-muted-foreground">
      <div>© {new Date().getFullYear()} Priyank Tyagi. All rights reserved.</div>
      <nav aria-label="Footer" className="flex flex-wrap justify-center gap-4">
        <a href={github} target="_blank" rel="noreferrer" className={linkClass}>
          github
        </a>
        <a href={linkedin} target="_blank" rel="noreferrer" className={linkClass}>
          linkedin
        </a>
        <a href="/resume.pdf" target="_blank" rel="noreferrer" className={linkClass}>
          resume
        </a>
        <Link href="/privacy" className={linkClass}>
          privacy
        </Link>
        <Link href="/terms" className={linkClass}>
          terms
        </Link>
      </nav>
    </footer>
  )
}
