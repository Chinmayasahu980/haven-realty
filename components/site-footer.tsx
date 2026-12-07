import Link from "next/link"
import { ArrowDownRight, ArrowUpRight, Home } from "lucide-react"

const footerLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Careers", href: "/careers" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Sitemap", href: "/sitemap" },
  { label: "FAQs", href: "/faqs" },
]

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/", mark: "f" },
  { label: "Instagram", href: "https://www.instagram.com/", mark: "@" },
  { label: "LinkedIn", href: "https://www.linkedin.com/", mark: "in" },
  { label: "YouTube", href: "https://www.youtube.com/", mark: ">" },
]

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-cta">
        <div className="footer-cta-inner">
          <Link className="footer-opportunity" href="/#home">
            <span className="footer-cta-icon"><Home size={21} /></span>
            <span className="footer-cta-copy">
              <span className="footer-eyebrow">A GOOD PLACE TO BEGIN</span>
              <strong>Find a home that feels like yours.</strong>
              <small>Explore considered homes in the neighborhoods you love.</small>
            </span>
            <span className="footer-cta-action">Explore homes <ArrowDownRight size={17} /></span>
          </Link>

          <Link className="footer-opportunity footer-opportunity-owner" href="/#sell">
            <span className="footer-cta-icon"><ArrowUpRight size={21} /></span>
            <span className="footer-cta-copy">
              <span className="footer-eyebrow">YOUR NEXT CHAPTER</span>
              <strong>Have a home to share?</strong>
              <small>Put your property in front of the right people.</small>
            </span>
            <span className="footer-cta-action">List your property <ArrowDownRight size={17} /></span>
          </Link>
        </div>
      </div>

      <div className="footer-main">
        <nav className="footer-links" aria-label="Company information">
          {footerLinks.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </nav>

        <div className="footer-bottom">
          <Link href="/" className="footer-brand" aria-label="Haven home">
            <span className="footer-brand-mark"><Home size={17} /></span>
            <span>haven<span className="footer-brand-dot">.</span></span>
          </Link>
          <span className="footer-copyright">Thoughtful homes, thoughtful moves. <span>© {new Date().getFullYear()} Haven Realty</span></span>
          <nav className="footer-socials" aria-label="Social media">
            {socialLinks.map(({ label, href, mark }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                <span aria-hidden="true">{mark}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
