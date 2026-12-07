import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft, Home } from "lucide-react"
import SiteFooter from "@/components/site-footer"

export default function InfoPageLayout({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string
  title: string
  intro: string
  children: ReactNode
}) {
  return (
    <div className="info-site-shell">
      <header className="info-header">
        <Link href="/" className="info-brand" aria-label="Haven home">
          <span className="info-brand-mark"><Home size={19} /></span>
          <span>haven<span className="info-brand-dot">.</span></span>
        </Link>
        <Link className="info-home-link" href="/">
          <ArrowLeft size={15} /> Back to homes
        </Link>
      </header>

      <main className="info-main">
        <section className="info-hero">
          <span className="info-eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{intro}</p>
        </section>
        <div className="info-content">{children}</div>
      </main>

      <SiteFooter />
    </div>
  )
}
