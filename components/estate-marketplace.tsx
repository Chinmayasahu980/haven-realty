"use client"

import { useMemo, useState } from "react"
import {
  ArrowDownUp,
  ArrowRight,
  BedDouble,
  Building2,
  BadgeCheck,
  Check,
  ChevronDown,
  Compass,
  ClipboardCheck,
  Filter,
  Globe2,
  Handshake,
  Heart,
  Home,
  House,
  MapPin,
  Menu,
  Mic,
  LocateFixed,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sofa,
  Sparkles,
  UserRound,
  UsersRound,
  X,
} from "lucide-react"
import SiteFooter from "@/components/site-footer"

type Property = {
  id: number
  name: string
  area: string
  price: string
  numericPrice: number
  beds: number
  baths: number
  sqft: string
  type: string
  image: string
  badge?: string
  rent?: boolean
}

const properties: Property[] = [
  {
    id: 1,
    name: "The Willow House",
    area: "Indiranagar, Bengaluru",
    price: "₹2.45 Cr",
    numericPrice: 24500000,
    beds: 3,
    baths: 3,
    sqft: "1,840",
    type: "Villa",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    badge: "JUST LISTED",
  },
  {
    id: 2,
    name: "Casa Verde",
    area: "Koramangala, Bengaluru",
    price: "₹1.82 Cr",
    numericPrice: 18200000,
    beds: 3,
    baths: 2,
    sqft: "1,560",
    type: "Apartment",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 3,
    name: "The Glasshouse",
    area: "Whitefield, Bengaluru",
    price: "₹3.10 Cr",
    numericPrice: 31000000,
    beds: 4,
    baths: 4,
    sqft: "2,420",
    type: "Penthouse",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
    badge: "OPEN HOUSE",
  },
  {
    id: 4,
    name: "Sunday Morning",
    area: "Jubilee Hills, Hyderabad",
    price: "₹1.25 L / mo",
    numericPrice: 125000,
    beds: 2,
    baths: 2,
    sqft: "1,320",
    type: "Apartment",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    rent: true,
  },
  {
    id: 5,
    name: "Olive & Oak",
    area: "Assagao, Goa",
    price: "₹4.80 Cr",
    numericPrice: 48000000,
    beds: 4,
    baths: 3,
    sqft: "2,760",
    type: "Villa",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 6,
    name: "Little Fern",
    area: "Powai, Mumbai",
    price: "₹85,000 / mo",
    numericPrice: 85000,
    beds: 2,
    baths: 2,
    sqft: "1,110",
    type: "Apartment",
    image:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85",
    rent: true,
    badge: "NEW",
  },
]

const categories = ["All homes", "Apartments", "Villas", "Penthouses"]

function Brand() {
  return (
    <a href="#home" className="brand" aria-label="Haven home">
      <span className="brand-mark">
        <Home size={18} strokeWidth={2.2} />
      </span>
      <span>
        haven<span className="brand-dot">.</span>
      </span>
    </a>
  )
}

function PropertyCard({
  property,
  saved,
  onSave,
  onOpen,
}: {
  property: Property
  saved: boolean
  onSave: () => void
  onOpen: () => void
}) {
  return (
    <article className="property-card">
      <button
        className="photo-button"
        onClick={onOpen}
        aria-label={`View ${property.name}`}
      >
        <img src={property.image} alt={`Interior of ${property.name}`} />

        {property.badge && (
          <span className="photo-badge">{property.badge}</span>
        )}
      </button>

      <button
        className={`save-button ${saved ? "is-saved" : ""}`}
        onClick={onSave}
        aria-label={saved ? "Remove from favorites" : "Save to favorites"}
      >
        <Heart size={18} fill={saved ? "currentColor" : "none"} />
      </button>

      <button className="card-info" onClick={onOpen}>
        <div className="card-title-line">
          <h3>{property.name}</h3>
          <span className="card-type">{property.type}</span>
        </div>

        <p className="property-location">
          <MapPin size={14} />
          {property.area}
        </p>

        <div className="card-bottom">
          <div className="property-specs">
            <span>
              <BedDouble size={15} />
              {property.beds} beds
            </span>

            <span>
              <Sofa size={15} />
              {property.baths} baths
            </span>

            <span>{property.sqft} sq ft</span>
          </div>

          <strong>{property.price}</strong>
        </div>
      </button>
    </article>
  )
}

export default function EstateMarketplace() {
  const [mode, setMode] = useState<"Buy" | "Rent">("Buy")
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All homes")
  const [saved, setSaved] = useState<number[]>([])
  const [showSaved, setShowSaved] = useState(false)
  const [selected, setSelected] = useState<Property | null>(null)
  const [filterOpen, setFilterOpen] = useState(false)
  const [maxPrice, setMaxPrice] = useState("Any price")
  const [accountOpen, setAccountOpen] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [locationOpen, setLocationOpen] = useState(false)
  const [city, setCity] = useState("Bengaluru")
  const [searchTab, setSearchTab] = useState("Buy")
  const [propertyType, setPropertyType] = useState("All Residential")

  const visible = useMemo(
    () =>
      properties.filter(
        (p) =>
          (showSaved ? saved.includes(p.id) : true) &&
          (mode === "Rent" ? p.rent : !p.rent) &&
          (p.area.toLowerCase().includes(query.toLowerCase()) ||
            p.name.toLowerCase().includes(query.toLowerCase())) &&
          (category === "All homes" ||
            p.type.toLowerCase() === category.slice(0, -1).toLowerCase()) &&
          (maxPrice === "Any price" || p.numericPrice <= Number(maxPrice)),
      ),
    [mode, query, category, showSaved, saved, maxPrice],
  )

  const toggleSaved = (id: number) => {
    setSaved((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    )
  }

  return (
    <main id="home" className="site-shell">
      <header className="topbar">
        <div className="nav-inner">
          <Brand />

          <div className="location-picker">
            <button
              className="location-trigger"
              type="button"
              aria-expanded={locationOpen}
              aria-controls="location-menu"
              onClick={() => setLocationOpen((open) => !open)}
            >
              <MapPin size={17} />
              <span>
                <small>Exploring</small>
                <strong>{city}</strong>
              </span>
              <ChevronDown size={15} />
            </button>
            {locationOpen && (
              <div className="location-menu" id="location-menu">
                <span className="location-menu-title">Choose a market</span>
                {["Bengaluru", "Hyderabad", "Goa", "Mumbai"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={city === item ? "city-option city-selected" : "city-option"}
                    onClick={() => {
                      setCity(item)
                      setQuery(item)
                      setLocationOpen(false)
                    }}
                  >
                    <MapPin size={14} />
                    {item}
                    {city === item && <Check size={14} />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <nav
            id="main-navigation"
            className={`desktop-nav ${mobileMenu ? "nav-open" : ""}`}
            aria-label="Main navigation"
          >
            <button
              className={!showSaved && mode === "Buy" ? "nav-active" : ""}
              onClick={() => {
                setMode("Buy")
                setShowSaved(false)
                setMobileMenu(false)
              }}
            >
              Buy
            </button>

            <button
              className={!showSaved && mode === "Rent" ? "nav-active" : ""}
              onClick={() => {
                setMode("Rent")
                setShowSaved(false)
                setMobileMenu(false)
              }}
            >
              Rent
            </button>

            <button
              className={showSaved ? "nav-active" : ""}
              onClick={() => {
                setShowSaved(true)
                setMobileMenu(false)
              }}
            >
              Saved homes
              {saved.length > 0 && (
                <span className="saved-count">{saved.length}</span>
              )}
            </button>

            <a href="#sell" onClick={() => setMobileMenu(false)}>
              For owners
            </a>
            <a
              className="mobile-list-link"
              href="#sell"
              onClick={() => setMobileMenu(false)}
            >
              List your property <ArrowRight size={15} />
            </a>
          </nav>

          <div className="nav-actions">
            <a className="list-property-button" href="#sell">
              List your property <ArrowRight size={15} />
            </a>
            <button
              className="profile-button"
              onClick={() => setAccountOpen(true)}
              aria-label="Sign in to Haven"
            >
              <span>Sign in</span>
              <span className="avatar">
                <UserRound size={16} />
              </span>
            </button>

            <button
              className="menu-button"
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Toggle navigation"
              aria-expanded={mobileMenu}
              aria-controls="main-navigation"
            >
              {mobileMenu ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <Sparkles size={13} />
            A little closer to home
          </span>

          <h1>
            Find a place
            <br />
            to <em>belong.</em>
          </h1>

          <p>Thoughtful homes, in the neighborhoods you love.</p>
        </div>

        <div className="search-panel">
          <div className="search-tabs">
            {["Buy", "Rent", "New Launch", "Commercial", "Plots/Land", "Projects"].map((tab) => (
              <button
                key={tab}
                className={searchTab === tab ? "selected" : ""}
                onClick={() => {
                  setSearchTab(tab)
                  if (tab === "Buy" || tab === "Rent") {
                    setMode(tab)
                    setShowSaved(false)
                  }
                }}
              >
                {tab}
              </button>
            ))}

            <a className="post-property-button" href="#sell">
              Post Property <span>FREE</span>
            </a>
          </div>

          <div className="search-controls">
            <label className="property-type-select">
              <span className="sr-only">Property category</span>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
              >
                <option>All Residential</option>
                <option>Apartments</option>
                <option>Villas</option>
                <option>Penthouses</option>
              </select>
              <ChevronDown size={16} />
            </label>

            <span className="search-divider" />

            <div className="location-input">
              <Search size={20} />
              <span className="sr-only">Search location or home</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Search "Hyderabad"'
              />
              {query && (
                <button
                  className="location-clear"
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="search-tools">
              <button
                className="location-tool"
                type="button"
                aria-label="Use my location"
                onClick={() => setQuery(city)}
              >
                <LocateFixed size={19} />
              </button>
              <button className="voice-tool" type="button" aria-label="Voice search">
                <Mic size={19} />
              </button>
              <button
                className="filter-trigger"
                type="button"
                onClick={() => setFilterOpen(true)}
                aria-label="Open filters"
              >
                <SlidersHorizontal size={17} />
              </button>
              <button className="search-submit" type="button" aria-label="Search homes">
                Search
              </button>
            </div>
          </div>
        </div>

        <div className="hero-note">
          <span className="note-dot" />
          A better way to find your next chapter
        </div>
      </section>

      <section className="listings-section" aria-label="Property listings">
        <div className="section-header">
          <div>
            <span className="section-kicker">CURATED FOR YOU</span>

            <h2>
              {showSaved
                ? "Your saved homes"
                : mode === "Buy"
                  ? "Homes worth coming home to"
                  : "A place to call yours"}
            </h2>

            <p>
              {showSaved
                ? `${visible.length} homes you’ve kept close`
                : "Good spaces. Good people. Great neighborhoods."}
            </p>
          </div>

          <button
            className="view-all"
            onClick={() => {
              setCategory("All homes")
              setShowSaved(false)
            }}
          >
            View all homes <ArrowRight size={16} />
          </button>
        </div>

        <div className="category-row">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`category-chip ${
                category === item ? "chip-active" : ""
              }`}
            >
              {item}
            </button>
          ))}

          <button className="sort-button" onClick={() => setFilterOpen(true)}>
            <ArrowDownUp size={15} />
            Sort & filter
          </button>
        </div>

        {visible.length ? (
          <div className="property-grid">
            {visible.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                saved={saved.includes(property.id)}
                onSave={() => toggleSaved(property.id)}
                onOpen={() => setSelected(property)}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Heart size={25} />

            <h3>
              {showSaved
                ? "Your shortlist starts here"
                : "No homes found just yet"}
            </h3>

            <p>
              {showSaved
                ? "Tap the heart on any home to keep it close."
                : "Try another neighborhood or adjust your filters."}
            </p>

            <button
              onClick={() => {
                setQuery("")
                setCategory("All homes")
                setMaxPrice("Any price")
                setShowSaved(false)
              }}
            >
              Explore all homes
            </button>
          </div>
        )}
      </section>

      <section className="service-strip" aria-label="Property services">
        <div className="service-strip-grid">
          <button type="button" className="service-item">
            <span className="service-icon"><UsersRound size={25} strokeWidth={1.6} /></span>
            <span><strong>Fractional Ownership</strong><small>Own high-value homes</small></span>
          </button>
          <button type="button" className="service-item">
            <span className="service-icon"><BadgeCheck size={25} strokeWidth={1.6} /></span>
            <span><strong>Legal Assistance</strong><small>Verified documentation</small></span>
          </button>
          <button type="button" className="service-item">
            <span className="service-icon"><ClipboardCheck size={25} strokeWidth={1.6} /></span>
            <span><strong>Sale Agreement</strong><small>Simple, secure process</small></span>
          </button>
          <button type="button" className="service-item">
            <span className="service-icon"><Building2 size={25} strokeWidth={1.6} /></span>
            <span><strong>Builder Projects</strong><span className="new-tag">NEW</span></span>
          </button>
          <button type="button" className="service-item">
            <span className="service-icon"><House size={25} strokeWidth={1.6} /></span>
            <span><strong>Interiors</strong><small>End-to-end design</small></span>
          </button>
          <button type="button" className="service-item">
            <span className="service-icon"><Globe2 size={25} strokeWidth={1.6} /></span>
            <span><strong>NRI Services</strong><small>Assistance from abroad</small></span>
          </button>
        </div>
      </section>

      <section className="advantage-section" aria-label="Why choose Haven">
        <div className="advantage-heading">
          <span>THE HAVEN DIFFERENCE</span>
          <h2>Why choose Haven</h2>
        </div>

        <div className="advantage-grid">
          <article className="advantage-card">
            <span className="advantage-number">01</span>
            <ShieldCheck size={30} strokeWidth={1.5} />
            <h3>Verified Owners</h3>
            <p>Connect directly with verified owners and avoid unnecessary brokerage.</p>
          </article>
          <article className="advantage-card">
            <span className="advantage-number">02</span>
            <ClipboardCheck size={30} strokeWidth={1.5} />
            <h3>Free Listing</h3>
            <p>List your property easily and reach serious, relevant buyers.</p>
          </article>
          <article className="advantage-card featured">
            <span className="advantage-number">03</span>
            <House size={30} strokeWidth={1.5} />
            <h3>Visit Less. Decide Better.</h3>
            <p>Detailed homes, clear information, and fewer wasted site visits.</p>
          </article>
          <article className="advantage-card">
            <span className="advantage-number">04</span>
            <Handshake size={30} strokeWidth={1.5} />
            <h3>Rental Support</h3>
            <p>From agreement to move-in, get help at every step of renting.</p>
          </article>
        </div>
      </section>

      <section id="sell" className="sell-banner">
        <div>
          <span className="section-kicker">
            YOUR HOME, YOUR NEXT CHAPTER
          </span>

          <h2>Ready to find the right buyer?</h2>

          <p>Thoughtful guidance from first listing to final keys.</p>
        </div>

        <button onClick={() => setAccountOpen(true)}>
          Let&apos;s talk <ArrowRight size={16} />
        </button>
      </section>

      <SiteFooter />

      <nav className="mobile-bottom" aria-label="Mobile navigation">
        <button
          className={!showSaved ? "bottom-active" : ""}
          onClick={() => setShowSaved(false)}
        >
          <Compass size={19} />
          <span>Explore</span>
        </button>

        <button onClick={() => setFilterOpen(true)}>
          <Filter size={19} />
          <span>Search</span>
        </button>

        <button
          className={showSaved ? "bottom-active" : ""}
          onClick={() => setShowSaved(true)}
        >
          <Heart size={19} />
          <span>Saved</span>
        </button>

        <button onClick={() => setAccountOpen(true)}>
          <UserRound size={19} />
          <span>Profile</span>
        </button>
      </nav>

      {/* Filter Dialog */}
      {filterOpen && (
        <div className="overlay" onClick={() => setFilterOpen(false)}>
          <section
            className="dialog filter-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="filter-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="dialog-heading">
              <div>
                <span className="section-kicker">MAKE IT YOURS</span>
                <h2 id="filter-title">Find your fit</h2>
              </div>

              <button
                className="close-button"
                onClick={() => setFilterOpen(false)}
                aria-label="Close filters"
              >
                <X size={20} />
              </button>
            </div>

            <label className="filter-label">Property type</label>

            <div className="filter-options">
              {categories.map((item) => (
                <button
                  className={
                    category === item ? "filter-option chosen" : "filter-option"
                  }
                  key={item}
                  onClick={() => setCategory(item)}
                >
                  {item}

                  {category === item && <Check size={15} />}
                </button>
              ))}
            </div>

            <label className="filter-label" htmlFor="filter-price">
              Maximum budget
            </label>

            <select
              id="filter-price"
              className="filter-select"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            >
              <option value="Any price">Any price</option>
              <option value="20000000">Under ₹2 Cr</option>
              <option value="30000000">Under ₹3 Cr</option>
            </select>

            <button
              className="apply-button"
              onClick={() => setFilterOpen(false)}
            >
              Show {visible.length} homes <ArrowRight size={16} />
            </button>
          </section>
        </div>
      )}

      {/* Property Details Dialog */}
      {selected && (
        <div className="overlay" onClick={() => setSelected(null)}>
          <section
            className="dialog detail-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-button detail-close"
              onClick={() => setSelected(null)}
              aria-label="Close details"
            >
              <X size={20} />
            </button>

            <img
              className="detail-image"
              src={selected.image}
              alt={`Interior of ${selected.name}`}
            />

            <div className="detail-copy">
              <span className="section-kicker">
                {selected.type.toUpperCase()} · {selected.sqft} SQ FT
              </span>

              <h2 id="detail-title">{selected.name}</h2>

              <p className="property-location">
                <MapPin size={15} />
                {selected.area}
              </p>

              <strong className="detail-price">{selected.price}</strong>

              <p className="detail-description">
                A considered home with generous natural light, warm finishes,
                and thoughtful spaces for everyday living. Set in a neighborhood
                with everything you need close by.
              </p>

              <div className="detail-specs">
                <span>
                  <BedDouble size={17} />
                  {selected.beds} bedrooms
                </span>

                <span>
                  <Sofa size={17} />
                  {selected.baths} bathrooms
                </span>

                <span>
                  <Building2 size={17} />
                  {selected.sqft} sq ft
                </span>
              </div>

              <button
                className="apply-button"
                onClick={() => {
                  setSelected(null)
                  setAccountOpen(true)
                }}
              >
                Get in touch <ArrowRight size={16} />
              </button>
            </div>
          </section>
        </div>
      )}

      {/* Sign In Dialog */}
      {accountOpen && (
        <div className="overlay" onClick={() => setAccountOpen(false)}>
          <section
            className="dialog account-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="account-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setAccountOpen(false)}
              aria-label="Close sign in"
            >
              <X size={20} />
            </button>

            <span className="brand-mark account-mark">
              <Home size={19} />
            </span>

            <span className="section-kicker">WELCOME TO HAVEN</span>

            <h2>A home for your home search.</h2>

            <p>
              Sign in to keep your favorite places close and pick up right
              where you left off.
            </p>

            <label className="filter-label" htmlFor="email">
              Email address
            </label>

            <input
              className="account-input"
              id="email"
              type="email"
              placeholder="you@example.com"
            />

            <button
              className="apply-button"
              onClick={() => setAccountOpen(false)}
            >
              Continue with email <ArrowRight size={16} />
            </button>

            <small>
              New to Haven? You&apos;ll create an account as you go.
            </small>
          </section>
        </div>
      )}
    </main>
  )
}