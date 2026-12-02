import type { Metadata } from "next"
import LegalPage, { type LegalSection } from "@/components/portfolio/LegalPage"
import { EMAIL } from "@/components/portfolio/data"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Privacy Policy | Priyank Tyagi",
  description: "What this portfolio collects, why, and who processes it.",
  alternates: { canonical: "/privacy" },
}

const UPDATED = "2 December 2026"

const sections: LegalSection[] = [
  {
    heading: "Who I am",
    body: (
      <p>
        This site ({SITE_URL}) is the personal portfolio of Priyank Tyagi, an individual based in Roorkee,
        Uttarakhand, India. I am the person responsible for any personal data collected here. You can reach me at{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    ),
  },
  {
    heading: "What I collect",
    body: (
      <>
        <p>I keep collection to the minimum needed to run the site and reply to you:</p>
        <ul>
          <li>
            <strong>Contact form.</strong> Your name, email address and message, only when you choose to send them.
          </li>
          <li>
            <strong>Email.</strong> Whatever you include if you write to me directly.
          </li>
          <li>
            <strong>Anonymous usage statistics.</strong> Pages viewed, referrer, country, browser and device type,
            collected by Vercel Web Analytics. It does not use cookies and does not identify you personally.
          </li>
          <li>
            <strong>Server logs.</strong> My hosting provider automatically records technical request data, such as
            IP address, user agent and time of request, to keep the site secure and running.
          </li>
        </ul>
        <p>
          I do not run advertising, sell data, build marketing profiles, or knowingly collect sensitive personal
          data.
        </p>
      </>
    ),
  },
  {
    heading: "Why I use it",
    body: (
      <ul>
        <li>To read and reply to your message (based on your request to be contacted).</li>
        <li>
          To understand which parts of the portfolio people find useful and to keep the site secure (my legitimate
          interest in running a working website).
        </li>
      </ul>
    ),
  },
  {
    heading: "Services that process data for me",
    body: (
      <>
        <p>The site relies on a few third-party services, each with its own privacy policy:</p>
        <ul>
          <li>
            <strong>Vercel</strong> hosts the site and provides Web Analytics.{" "}
            <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noreferrer">
              Vercel privacy policy
            </a>
          </li>
          <li>
            <strong>Formspree</strong> receives contact-form submissions and forwards them to my inbox.{" "}
            <a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noreferrer">
              Formspree privacy policy
            </a>
          </li>
          <li>
            <strong>GitHub</strong> serves my profile picture, and my public contribution graph is loaded from a
            public GitHub data service. Your browser connects to these directly, so they can see your IP address.{" "}
            <a
              href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
              target="_blank"
              rel="noreferrer"
            >
              GitHub privacy statement
            </a>
          </li>
        </ul>
        <p>These providers may store or process data outside India.</p>
      </>
    ),
  },
  {
    heading: "Cookies and local storage",
    body: (
      <p>
        The site sets no tracking or advertising cookies. It stores one value in your browser&apos;s local storage
        to remember whether you chose the light or dark theme. You can clear it at any time from your browser
        settings.
      </p>
    ),
  },
  {
    heading: "How long I keep it",
    body: (
      <p>
        I keep contact messages and email for as long as needed to continue the conversation, and delete them on
        request. Analytics are kept in aggregate form. Hosting logs are kept for the period set by Vercel.
      </p>
    ),
  },
  {
    heading: "Your rights",
    body: (
      <p>
        Depending on where you live, including under India&apos;s Digital Personal Data Protection Act, 2023 and the
        EU/UK GDPR, you may ask to see, correct or delete the personal data I hold about you, or withdraw your
        consent. Email me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a> and I will respond within 30 days. You may
        also complain to your local data protection authority.
      </p>
    ),
  },
  {
    heading: "Children",
    body: <p>This site is not directed at children, and I do not knowingly collect data from anyone under 18.</p>,
  },
  {
    heading: "Changes to this policy",
    body: (
      <p>
        If I change how the site handles data, I will update this page and the date at the top. Material changes
        will be noted here.
      </p>
    ),
  },
]

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated={UPDATED}
      intro={
        <p>
          This policy explains what information this portfolio collects when you visit it or get in touch, how I use
          it, and the choices you have. The short version: I only collect what you send me and anonymous visit
          statistics, and I never sell it.
        </p>
      }
      sections={sections}
    />
  )
}
