import type { Metadata } from "next"
import InfoPageLayout from "@/components/info-page-layout"

export const metadata: Metadata = {
  title: "FAQs | Haven Realty",
  description: "Get answers to common questions about finding and listing homes on Haven.",
}

const questions = [
  { question: "What is Haven?", answer: "Haven is a property discovery experience designed to help people explore homes and help property owners share their listings." },
  { question: "Can I browse homes without an account?", answer: "Yes. You can explore the homes shown on the site without signing in. Some features may ask you to provide details before you continue." },
  { question: "How do I find a home in a particular area?", answer: "Use the search field on the home page to look for a city, neighborhood, or home name. You can also switch between buying and renting and use the available filters." },
  { question: "How do I list my property?", answer: "Choose “List your property” on the home page or in the footer to start a conversation about sharing your home on Haven." },
  { question: "Are property details guaranteed to be current?", answer: "Property information can change and may be supplied by owners or other contributors. Confirm availability, pricing, and other important details directly before making a decision." },
  { question: "Does Haven provide legal or financial advice?", answer: "No. Haven provides property discovery information, not legal, financial, or investment advice. Consult a qualified professional for advice about your situation." },
]

export default function FAQsPage() {
  return (
    <InfoPageLayout
      eyebrow="A few helpful answers"
      title="Frequently asked questions"
      intro="Quick answers to help you get started with finding or sharing a home on Haven."
    >
      <div className="faq-list">
        {questions.map(({ question, answer }, index) => (
          <details className="faq-item" key={question}>
            <summary><span className="faq-number">{String(index + 1).padStart(2, "0")}</span><span>{question}</span><span className="faq-toggle" aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </InfoPageLayout>
  )
}
