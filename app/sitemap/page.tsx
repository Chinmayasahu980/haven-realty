import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import InfoPageLayout from "@/components/info-page-layout"

export const metadata: Metadata = {
  title: "Sitemap | Haven Realty",
  description: "Browse the main pages on the Haven Realty website.",
}

const pages = [
  { label: "Home", href: "/", description: "Explore homes and property services." },
  { label: "About Us", href: "/about-us", description: "Our approach to a more thoughtful home search." },
  { label: "Careers", href: "/careers", description: "Learn about building with Haven." },
  { label: "Terms & Conditions", href: "/terms-and-conditions", description: "The terms for using this website." },
  { label: "Privacy Policy", href: "/privacy-policy", description: "How information is handled on this site." },
  { label: "Testimonials", href: "/testimonials", description: "Stories and feedback from the Haven community." },
  { label: "FAQs", href: "/faqs", description: "Answers to common questions." },
]

export default function SitemapPage() {
  return (
    <InfoPageLayout
      eyebrow="Find your way around"
      title="Sitemap"
      intro="A simple guide to the pages and information available across Haven."
    >
      <nav className="sitemap-list" aria-label="All website pages">
        {pages.map((page, index) => (
          <Link className="sitemap-item" href={page.href} key={page.href}>
            <span className="sitemap-number">{String(index + 1).padStart(2, "0")}</span>
            <span className="sitemap-copy"><strong>{page.label}</strong><small>{page.description}</small></span>
            <ArrowUpRight size={18} />
          </Link>
        ))}
      </nav>
    </InfoPageLayout>
  )
}
