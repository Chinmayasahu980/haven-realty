import type { Metadata } from "next"
import InfoPageLayout from "@/components/info-page-layout"

export const metadata: Metadata = {
  title: "Privacy Policy | Haven Realty",
  description: "Learn how Haven approaches the information you share while using this site.",
}

export default function PrivacyPolicyPage() {
  return (
    <InfoPageLayout
      eyebrow="Your information, treated with care"
      title="Privacy Policy"
      intro="This page describes the types of information a property platform like Haven may handle and the choices you should have."
    >
      <div className="legal-content">
        <p className="legal-updated">Last updated: December 7, 2026</p>
        <section><h2>Information you provide</h2><p>When you contact us, create an account, save a home, or submit a property, you may provide details such as your name, contact information, preferences, and property information.</p></section>
        <section><h2>Information collected by the site</h2><p>The website may use technical information such as browser type, device details, and pages visited to keep the service working, understand how it is used, and improve the experience. The exact technologies in use should be described in the site’s production configuration.</p></section>
        <section><h2>How information may be used</h2><p>Information may be used to provide requested features, respond to inquiries, connect people about a property, protect the service, and improve the website. We do not ask you to share information that is not needed for the action you choose.</p></section>
        <section><h2>Sharing and retention</h2><p>Information should only be shared where needed to provide a requested service, comply with applicable requirements, or protect users and the platform. It should be kept only for as long as needed for those purposes.</p></section>
        <section><h2>Your choices and this policy</h2><p>You can choose what information you submit and can stop using the site at any time. Applicable privacy rights depend on where you live. This policy must be tailored to the actual data practices and legal requirements before launch.</p></section>
      </div>
    </InfoPageLayout>
  )
}
