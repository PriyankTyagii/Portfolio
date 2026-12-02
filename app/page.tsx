import Hero from "@/components/portfolio/Hero"
import Experience from "@/components/portfolio/Experience"
import Education from "@/components/portfolio/Education"
import Achievements from "@/components/portfolio/Achievements"
import Projects from "@/components/portfolio/Projects"
import GithubActivity from "@/components/portfolio/GithubActivity"
import Skills from "@/components/portfolio/Skills"
import Contact from "@/components/portfolio/Contact"
import Dock from "@/components/portfolio/Dock"
import SiteFooter from "@/components/portfolio/SiteFooter"
import { HomeStructuredData } from "@/components/portfolio/StructuredData"

export default function Home() {
  return (
    <>
      <HomeStructuredData />
      <main className="flex min-h-screen flex-col bg-background pb-16">
        <Hero />
        <Experience />
        <Education />
        <Projects />
        <GithubActivity />
        <Skills />
        <Achievements />
        <Contact />

        <SiteFooter />
      </main>
      <Dock />
    </>
  )
}
