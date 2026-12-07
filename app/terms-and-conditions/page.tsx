import type { Metadata } from "next"
import InfoPageLayout from "@/components/info-page-layout"

export const metadata: Metadata = {
  title: "Terms & Conditions | Haven Realty",
  description: "Read the terms that apply when using the Haven Realty website.",
}

export default function TermsAndConditionsPage() {
  return (
    <InfoPageLayout
      eyebrow="The important details"
      title="Terms & Conditions"
      intro="These terms explain the basics of using Haven. Please read them before browsing or sharing information on the site."
    >
      <div className="legal-content">
        <p className="legal-updated">Last updated: December 7, 2026</p>
        <section><h2>Using Haven</h2><p>Haven provides an online experience for exploring residential property information. By accessing this website, you agree to use it lawfully and in a way that does not interfere with other people’s use of the service.</p></section>
        <section><h2>Property information</h2><p>Property details, availability, pricing, images, and descriptions may be supplied or updated by property owners or other contributors. Information is provided for general reference and may change. Please verify important details directly before making a decision.</p></section>
        <section><h2>Accounts and submissions</h2><p>If you submit information through Haven, you are responsible for ensuring it is accurate and that you have permission to share it. Keep your account details secure and let us know if you believe someone has used your account without permission.</p></section>
        <section><h2>Acceptable use</h2><p>Do not misuse the website, attempt to disrupt its operation, submit unlawful or misleading content, or use information from the site in a way that violates another person’s rights.</p></section>
        <section><h2>Availability and changes</h2><p>We may update, suspend, or remove parts of the website as the service evolves. These terms may also be revised from time to time; continued use after a revision means you accept the updated terms.</p></section>
        <section><h2>Important notice</h2><p>Haven is not a substitute for independent legal, financial, or property advice. These website terms are a general summary and should be reviewed and completed for your jurisdiction before the service is used commercially.</p></section>
      </div>
    </InfoPageLayout>
  )
}
