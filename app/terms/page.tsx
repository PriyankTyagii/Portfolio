import type { Metadata } from "next"
import Link from "next/link"
import LegalPage, { type LegalSection } from "@/components/portfolio/LegalPage"
import { EMAIL } from "@/components/portfolio/data"
import { SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Terms and Conditions | Priyank Tyagi",
  description: "The terms for using this portfolio site and its content.",
  alternates: { canonical: "/terms" },
}

const UPDATED = "2 December 2026"

const sections: LegalSection[] = [
  {
    heading: "About these terms",
    body: (
      <p>
        These terms apply to your use of {SITE_URL} (the &quot;site&quot;), the personal portfolio of Priyank Tyagi.
        By using the site you agree to them. If you do not agree, please do not use the site.
      </p>
    ),
  },
  {
    heading: "What the site is for",
    body: (
      <p>
        The site presents my work, experience and projects, and offers a way to contact me. It is informational
        only. Nothing on it is an offer of services, a contract, or professional advice.
      </p>
    ),
  },
  {
    heading: "Intellectual property",
    body: (
      <>
        <p>
          Unless stated otherwise, the text, design, images and resume on this site are © Priyank Tyagi. You may
          view, share links to, and download my resume for recruiting or evaluation purposes. Please do not copy,
          republish or present the content as your own without my written permission.
        </p>
        <p>
          Source code for individual projects is governed by the license in each project&apos;s own repository.
          Company names, logos and trademarks shown here belong to their respective owners and appear only to
          describe my work with or for them; their use does not imply endorsement.
        </p>
      </>
    ),
  },
  {
    heading: "Accuracy of information",
    body: (
      <p>
        I try to keep the information on this site accurate and current, but it is provided &quot;as is&quot;
        without warranties of any kind. Project metrics describe results at the time the work was done. Live
        project demos may change, break or be taken down without notice.
      </p>
    ),
  },
  {
    heading: "Acceptable use",
    body: (
      <>
        <p>When using the site, including the contact form, you agree not to:</p>
        <ul>
          <li>send spam, unsolicited advertising, or malicious content;</li>
          <li>try to disrupt, overload, or gain unauthorised access to the site or its infrastructure;</li>
          <li>scrape the site in a way that harms its performance, or use it for any unlawful purpose.</li>
        </ul>
      </>
    ),
  },
  {
    heading: "Links to other sites",
    body: (
      <p>
        The site links to external websites, such as GitHub, LinkedIn and live project demos. I am not responsible
        for their content, availability or privacy practices.
      </p>
    ),
  },
  {
    heading: "Limitation of liability",
    body: (
      <p>
        To the fullest extent permitted by law, I am not liable for any loss or damage arising from your use of, or
        inability to use, the site or any linked project. Nothing in these terms limits liability that cannot be
        limited under applicable law.
      </p>
    ),
  },
  {
    heading: "Privacy",
    body: (
      <p>
        How I handle personal data is described in the <Link href="/privacy">Privacy Policy</Link>.
      </p>
    ),
  },
  {
    heading: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of India. Any dispute will be subject to the jurisdiction of the
        courts of Uttarakhand, India.
      </p>
    ),
  },
  {
    heading: "Changes and contact",
    body: (
      <p>
        I may update these terms from time to time; the date at the top shows the latest version. Questions? Email{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    ),
  },
]

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      updated={UPDATED}
      intro={<p>Plain-language terms for using this portfolio. They are short because the site is simple.</p>}
      sections={sections}
    />
  )
}
