import type { Metadata } from "next"
import { Heart } from "lucide-react"
import InfoPageLayout from "@/components/info-page-layout"

export const metadata: Metadata = {
  title: "Testimonials | Haven Realty",
  description: "Read feedback from people who have used Haven to explore homes.",
}

export default function TestimonialsPage() {
  return (
    <InfoPageLayout
      eyebrow="Stories make a place"
      title="Every move means something."
      intro="The best measure of Haven is the experience people have while finding a place to call home."
    >
      <section className="testimonial-empty">
        <span className="testimonial-heart"><Heart size={25} /></span>
        <span className="info-section-label">FROM THE HAVEN COMMUNITY</span>
        <h2>We’re making room for real stories.</h2>
        <p>We’re currently gathering feedback from home seekers and property owners. When we share a testimonial, it will come from a real Haven community member and reflect their own experience.</p>
      </section>
      <div className="info-card-grid">
        <article className="info-small-card"><span>FOR HOME SEEKERS</span><h3>A search with more clarity</h3><p>Explore homes, compare the details, and take the next step when you’re ready.</p></article>
        <article className="info-small-card"><span>FOR PROPERTY OWNERS</span><h3>A simpler way to share</h3><p>Present your property and connect with people looking for their next home.</p></article>
      </div>
    </InfoPageLayout>
  )
}
