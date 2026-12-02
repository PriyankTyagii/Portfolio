import { SITE_URL } from "@/lib/site"
import { PROFILE, PROJECTS, SOCIALS } from "./data"

const sameAs = SOCIALS.filter((s) => s.href.startsWith("http")).map((s) => s.href)

const person = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: PROFILE.name,
  url: SITE_URL,
  image: PROFILE.avatar,
  jobTitle: "Founding Engineer",
  description:
    "AI-native full-stack engineer who ships AI products end to end: iOS apps, backends, LLM features and growth.",
  worksFor: { "@type": "Organization", name: "PeakRoutine" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "College of Engineering Roorkee" },
  address: { "@type": "PostalAddress", addressLocality: "Roorkee", addressRegion: "Uttarakhand", addressCountry: "IN" },
  knowsAbout: [
    "Full-stack development",
    "LLM applications",
    "Retrieval-augmented generation",
    "LLM evaluation",
    "Flutter",
    "iOS",
    "Next.js",
    "React",
    "Spring Boot",
    "FastAPI",
    "Python",
    "TypeScript",
  ],
  sameAs,
}

const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Priyank Tyagi",
  inLanguage: "en",
  publisher: { "@id": `${SITE_URL}/#person` },
}

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: all values are static strings from this repo.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}

/** Home page: the profile page about Priyank, plus the site and person entities. */
export function HomeStructuredData() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          person,
          website,
          {
            "@type": "ProfilePage",
            "@id": `${SITE_URL}/#profilepage`,
            url: SITE_URL,
            name: "Priyank Tyagi | AI-Native Full-Stack Engineer",
            isPartOf: { "@id": `${SITE_URL}/#website` },
            mainEntity: { "@id": `${SITE_URL}/#person` },
          },
        ],
      }}
    />
  )
}

/** /projects: the list of projects, each credited to Priyank. */
export function ProjectsStructuredData() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Projects by Priyank Tyagi",
        itemListElement: PROJECTS.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: p.name,
            description: p.desc,
            codeRepository: p.github,
            url: `${SITE_URL}/projects/${p.slug}`,
            ...("link" in p && p.link ? { sameAs: p.link } : {}),
            ...(p.thumb ? { image: `${SITE_URL}${p.thumb}` } : {}),
            keywords: p.tags.join(", "),
            author: { "@type": "Person", name: PROFILE.name, url: SITE_URL },
          },
        })),
      }}
    />
  )
}
