import type { Metadata } from "next"
import InfoPageLayout from "@/components/info-page-layout"

export const metadata: Metadata = {
  title: "About Us | Haven Realty",
  description: "Learn about Haven's thoughtful approach to finding and sharing a home.",
}

export default function AboutUsPage() {
  return (
    <InfoPageLayout
      eyebrow="A more considered way home"
      title="A home is more than an address."
      intro="Haven brings people and places together with clarity, care, and a little more room to find the right fit."
    >
      <section className="info-story-card">
        <span className="info-section-label">OUR POINT OF VIEW</span>
        <h2>Make the search feel more human.</h2>
        <p>Finding a home can be one of life’s biggest decisions. We believe the experience should feel informed, welcoming, and focused on what matters to you—not just a list of listings.</p>
        <p>Haven is a place to explore thoughtfully presented homes, compare your options, and take the next step with confidence. Whether you’re looking for a first home, a new neighborhood, or a place to share, we’re here to make the journey feel simpler.</p>
      </section>
      <div className="info-card-grid">
        <article className="info-small-card"><span>01</span><h3>People first</h3><p>Your priorities should lead the search. We make space for the details that make a place feel right.</p></article>
        <article className="info-small-card"><span>02</span><h3>Clarity at every step</h3><p>Useful information helps you compare homes and make decisions at your own pace.</p></article>
        <article className="info-small-card"><span>03</span><h3>Better connections</h3><p>We bring home seekers and property owners closer to a more direct conversation.</p></article>
      </div>
    </InfoPageLayout>
  )
}
