import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, HeartHandshake, Lightbulb, Sprout } from "lucide-react"
import InfoPageLayout from "@/components/info-page-layout"

export const metadata: Metadata = {
  title: "Careers | Haven Realty",
  description: "Discover what it means to build a more thoughtful home-finding experience with Haven.",
}

export default function CareersPage() {
  return (
    <InfoPageLayout
      eyebrow="Build what feels like home"
      title="Good work starts with good people."
      intro="We’re shaping a more thoughtful property experience—and we believe the best way to do that is together."
    >
      <section className="info-story-card careers-callout">
        <span className="info-section-label">LIFE AT HAVEN</span>
        <h2>Bring your perspective. Make a difference.</h2>
        <p>Haven is built around curiosity, care, and the belief that big decisions deserve better experiences. We value people who ask thoughtful questions, take ownership, and treat customers and teammates with respect.</p>
        <Link className="info-inline-link" href="/about-us">Get to know Haven <ArrowRight size={16} /></Link>
      </section>
      <div className="info-card-grid">
        <article className="info-small-card"><HeartHandshake size={23} /><h3>People over process</h3><p>Keep real needs at the center of the work we do.</p></article>
        <article className="info-small-card"><Lightbulb size={23} /><h3>Room for ideas</h3><p>Bring a point of view and help us make things better.</p></article>
        <article className="info-small-card"><Sprout size={23} /><h3>Grow with purpose</h3><p>Build skills while helping create a more helpful experience.</p></article>
      </div>
      <section className="info-note">
        <h2>No open roles right now</h2>
        <p>We don’t have any listed openings at the moment. Please check back soon for future opportunities to join the Haven team.</p>
      </section>
    </InfoPageLayout>
  )
}
