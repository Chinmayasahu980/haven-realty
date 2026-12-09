import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, BedDouble, Building2, Home, MapPin, Sofa } from "lucide-react"
import SiteFooter from "@/components/site-footer"
import { properties } from "@/lib/properties"

export function generateStaticParams() {
  return properties.map((property) => ({ id: String(property.id) }))
}

export default async function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const property = properties.find((item) => item.id === Number(id))

  if (!property) notFound()

  return (
    <main className="site-shell">
      <header className="topbar">
        <div className="nav-inner">
          <Link href="/" className="brand" aria-label="Haven home">
            <span className="brand-mark"><Home size={18} strokeWidth={2.2} /></span>
            <span>haven<span className="brand-dot">.</span></span>
          </Link>
          <Link href="/#listings" className="list-property-button">
            <ArrowLeft size={15} /> Back to properties
          </Link>
        </div>
      </header>

      <div className="property-detail-page">
        <section className="dialog detail-dialog property-detail-card" aria-labelledby="detail-title">
          <img className="detail-image" src={property.imagePath} alt={property.title} />
          <div className="detail-copy">
            <span className="section-kicker">
              {property.type.toUpperCase()} · {property.size.toUpperCase()}
            </span>
            <h1 id="detail-title">{property.title}</h1>
            <p className="property-location">
              <MapPin size={15} />
              {property.locality}, {property.city}
            </p>
            <strong className="detail-price">{property.price}</strong>
            <p className="detail-description">{property.description}</p>
            <div className="detail-specs">
              <span><MapPin size={17} />{property.area}</span>
              {property.bedrooms > 0 && (
                <span><BedDouble size={17} />{property.bedrooms} bedrooms</span>
              )}
              {property.bathrooms > 0 && (
                <span><Sofa size={17} />{property.bathrooms} bathrooms</span>
              )}
              <span><Building2 size={17} />{property.size}</span>
            </div>
            <Link className="apply-button property-contact-link" href="/#sell">
              Get in touch
            </Link>
          </div>
        </section>
      </div>

      <SiteFooter />
    </main>
  )
}
