"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import type { CSSProperties } from "react"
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
  Info,
  MapPin,
  Menu,
  Mic,
  LocateFixed,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sofa,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  TrendingUp,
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

type LocationSuggestion = {
  label: string
  detail: string
  searchTerm: string
  kind: string
}

type GeocodingResult = {
  display_name: string
  type: string
  lat?: string
  lon?: string
  address?: {
    building?: string
    city?: string
    city_district?: string
    county?: string
    hamlet?: string
    house_number?: string
    neighbourhood?: string
    postcode?: string
    road?: string
    suburb?: string
    town?: string
    village?: string
    state?: string
  }
}

function getNearbySuggestions(result: GeocodingResult): LocationSuggestion[] {
  const address = result.address
  if (!address) return []

  const city = address.city ?? address.town ?? address.village ?? address.state
  const details = [city, address.state]
    .filter((part, index, parts): part is string => Boolean(part) && parts.indexOf(part) === index)
    .join(", ")
  const places = [
    { label: address.neighbourhood ?? address.suburb, kind: "Nearby area" },
    { label: address.city_district ?? address.hamlet, kind: "Nearby locality" },
    { label: address.town ?? address.village ?? address.city, kind: "City" },
  ]
  const suggestions = places
    .filter((place): place is { label: string; kind: string } => Boolean(place.label))
    .map((place) => ({
      label: place.label,
      detail: details,
      searchTerm: [place.label, city].filter((part, index, parts): part is string =>
        Boolean(part) && parts.indexOf(part) === index,
      ).join(", "),
      kind: place.kind,
    }))

  if (address.postcode) {
    suggestions.push({
      label: address.postcode,
      detail: details,
      searchTerm: address.postcode,
      kind: "PIN code",
    })
  }

  return suggestions.filter(
    (location, index, locations) =>
      locations.findIndex((item) => item.searchTerm.toLowerCase() === location.searchTerm.toLowerCase()) === index,
  )
}

const popularLocations: LocationSuggestion[] = [
  { label: "Bengaluru", detail: "Karnataka", searchTerm: "Bengaluru", kind: "City" },
  { label: "Indiranagar", detail: "Bengaluru, Karnataka", searchTerm: "Indiranagar, Bengaluru", kind: "Locality" },
  { label: "Koramangala", detail: "Bengaluru, Karnataka", searchTerm: "Koramangala, Bengaluru", kind: "Locality" },
  { label: "Whitefield", detail: "Bengaluru, Karnataka", searchTerm: "Whitefield, Bengaluru", kind: "Locality" },
  { label: "Hyderabad", detail: "Telangana", searchTerm: "Hyderabad", kind: "City" },
  { label: "Goa", detail: "India", searchTerm: "Goa", kind: "City" },
  { label: "Mumbai", detail: "Maharashtra", searchTerm: "Mumbai", kind: "City" },
  { label: "Bhubaneswar", detail: "Odisha", searchTerm: "Bhubaneswar", kind: "City" },
  { label: "560001", detail: "Bengaluru, Karnataka", searchTerm: "560001", kind: "PIN code" },
  { label: "560034", detail: "Koramangala, Bengaluru", searchTerm: "560034", kind: "PIN code" },
  { label: "500001", detail: "Hyderabad, Telangana", searchTerm: "500001", kind: "PIN code" },
  { label: "400001", detail: "Mumbai, Maharashtra", searchTerm: "400001", kind: "PIN code" },
]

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

const topGainers = [
  { area: "Patia", type: "Apartments", growth: "+8.4%", period: "this quarter", tone: "copper" },
  { area: "Kalinganagar", type: "Residential plots", growth: "+6.7%", period: "this quarter", tone: "green" },
  { area: "Chandrasekharpur", type: "Family homes", growth: "+5.9%", period: "this quarter", tone: "blue" },
]

const demandCategories = [
  {
    name: "Apartment",
    description: "Most searched localities for Flat/Apartment",
    localities: [
      { name: "Patia", searches: 12 },
      { name: "Sundarpada", searches: 5 },
      { name: "Chandrasekharpur", searches: 5 },
      { name: "Cuttack Puri Road", searches: 5 },
      { name: "Tankapani Road", searches: 4 },
    ],
  },
  {
    name: "Plots",
    description: "Most searched localities for plots",
    localities: [
      { name: "Patia", searches: 6 },
      { name: "Cuttack Puri Road", searches: 4 },
      { name: "Tankapani Road", searches: 3 },
      { name: "Sundarpada", searches: 3 },
      { name: "Kalinganagar", searches: 3 },
    ],
  },
  {
    name: "Builder Floor",
    description: "Most searched localities for builder floors",
    localities: [
      { name: "Patia", searches: 8 },
      { name: "Sundarpada", searches: 6 },
      { name: "Hanspal", searches: 4 },
      { name: "Tankapani Road", searches: 3 },
      { name: "Cuttack Puri Road", searches: 3 },
    ],
  },
]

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
  const [locationSearch, setLocationSearch] = useState("")
  const [nearbyLocations, setNearbyLocations] = useState<LocationSuggestion[]>([])
  const [nearbyAnchor, setNearbyAnchor] = useState("")
  const [nearbyLoading, setNearbyLoading] = useState(false)
  const [nearbyError, setNearbyError] = useState("")
  const [remoteLocations, setRemoteLocations] = useState<LocationSuggestion[]>([])
  const [locationLoading, setLocationLoading] = useState(false)
  const [locationError, setLocationError] = useState("")
  const [locating, setLocating] = useState(false)
  const lastGeocodingRequest = useRef(0)
  const [searchTab, setSearchTab] = useState("Buy")
  const [propertyType, setPropertyType] = useState("All Residential")
  const [demandFeedback, setDemandFeedback] = useState<"yes" | "no" | null>(null)
  const [openNavMenu, setOpenNavMenu] = useState<string | null>(null)

  useEffect(() => {
    const savedLocation = window.localStorage.getItem("haven-location")
    const savedSearch = window.localStorage.getItem("haven-location-search")
    if (savedLocation) setCity(savedLocation)
    if (savedSearch) setQuery(savedSearch)
  }, [])

  useEffect(() => {
    const search = locationSearch.trim()
    if (!locationOpen || search.length < 2) {
      setRemoteLocations([])
      setLocationLoading(false)
      return
    }

    const controller = new AbortController()
    const delay = Math.max(700, 1000 - (Date.now() - lastGeocodingRequest.current))
    setLocationLoading(true)
    setLocationError("")

    const timeout = window.setTimeout(async () => {
      lastGeocodingRequest.current = Date.now()
      try {
        const params = new URLSearchParams({
          q: search,
          format: "jsonv2",
          addressdetails: "1",
          countrycodes: "in",
          limit: "5",
        })
        const response = await fetch(`https://nominatim.openstreetmap.org/search?${params}`, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        })
        if (!response.ok) throw new Error("Location search is temporarily unavailable.")
        const results = (await response.json()) as GeocodingResult[]
        setRemoteLocations(
          results.map((result) => {
            const address = result.address
            const place =
              address?.neighbourhood ??
              address?.suburb ??
              address?.city_district ??
              address?.town ??
              address?.village ??
              address?.city ??
              result.display_name.split(",")[0]
            const cityName = address?.city ?? address?.town ?? address?.village
            const label = address?.postcode && /^\d{6}$/.test(search)
              ? address.postcode
              : place
            const detail = [
              address?.postcode && label !== address.postcode ? address.postcode : undefined,
              cityName,
              address?.state,
            ]
              .filter((part, index, parts): part is string => Boolean(part) && parts.indexOf(part) === index)
              .join(", ") || result.display_name
            return {
              label,
              detail,
              searchTerm: [place, cityName].filter((part, index, parts): part is string =>
                Boolean(part) && parts.indexOf(part) === index,
              ).join(", "),
              kind: result.type.replaceAll("_", " "),
            }
          }),
        )
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          setLocationError(error.message)
          setRemoteLocations([])
        }
      } finally {
        if (!controller.signal.aborted) setLocationLoading(false)
      }
    }, delay)

    return () => {
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [locationOpen, locationSearch])

  const localSuggestions = useMemo(() => {
    const search = locationSearch.trim().toLowerCase()
    const matches = search
      ? popularLocations.filter((location) =>
          `${location.label} ${location.detail} ${location.kind}`.toLowerCase().includes(search),
        )
      : popularLocations.slice(0, 6)
    return matches
  }, [locationSearch])

  const suggestions = useMemo(() => {
    const baseSuggestions = locationSearch ? localSuggestions : nearbyLocations.length ? nearbyLocations : localSuggestions
    const localTerms = new Set(baseSuggestions.map((location) => location.searchTerm.toLowerCase()))
    return [
      ...baseSuggestions,
      ...remoteLocations.filter((location) => !localTerms.has(location.searchTerm.toLowerCase())),
    ].slice(0, 7)
  }, [localSuggestions, nearbyLocations, locationSearch, remoteLocations])

  const selectLocation = (location: LocationSuggestion) => {
    setCity(location.label)
    setQuery(location.searchTerm)
    window.localStorage.setItem("haven-location", location.label)
    window.localStorage.setItem("haven-location-search", location.searchTerm)
    setLocationOpen(false)
    setLocationSearch("")
    setLocationError("")
  }

  const useCurrentLocation = () => {
    if (locating) return
    if (!navigator.geolocation) {
      setLocationError("Your browser does not support location access.")
      return
    }

    setLocating(true)
    setLocationError("")
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const params = new URLSearchParams({
            lat: String(coords.latitude),
            lon: String(coords.longitude),
            format: "jsonv2",
            addressdetails: "1",
            zoom: "18",
          })
          const response = await fetch(`https://nominatim.openstreetmap.org/reverse?${params}`, {
            headers: { Accept: "application/json" },
          })
          if (!response.ok) throw new Error("We couldn't identify this location. Try searching instead.")
          const result = (await response.json()) as GeocodingResult
          const address = result.address
          const nearby = getNearbySuggestions(result)
          setNearbyLocations(nearby)
          setNearbyAnchor(address?.neighbourhood ?? address?.suburb ?? address?.town ?? address?.city ?? "")
          const street = address?.house_number && address.road
            ? `${address.house_number} ${address.road}`
            : address?.building ?? address?.road
          const locality =
            address?.neighbourhood ??
            address?.suburb ??
            address?.city_district ??
            address?.hamlet ??
            address?.town ??
            address?.village ??
            address?.city ??
            address?.postcode
          const cityName = address?.city ?? address?.town ?? address?.village ?? address?.state
          const label = [street, locality, cityName]
            .filter((part, index, parts): part is string => Boolean(part) && parts.indexOf(part) === index)
            .join(", ") || result.display_name
          const searchTerm = [locality, cityName]
            .filter((part, index, parts): part is string => Boolean(part) && parts.indexOf(part) === index)
            .join(", ") || label
          selectLocation({
            label,
            detail: [address?.postcode, address?.state]
              .filter((part, index, parts): part is string => Boolean(part) && parts.indexOf(part) === index)
              .join(", ") || `GPS accuracy ±${Math.round(coords.accuracy)} m`,
            searchTerm,
            kind: "Current location",
          })
        } catch (error) {
          if (error instanceof Error) setLocationError(error.message)
        } finally {
          setLocating(false)
        }
      },
      (error) => {
        setLocationError(
          error.code === error.PERMISSION_DENIED
            ? "Location access was denied. You can search for a place instead."
            : "We couldn't access your location. Please try again or search for a place.",
        )
        setLocating(false)
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 },
    )
  }

  const loadNearbyLocations = () => {
    if (nearbyLoading) return
    if (!navigator.geolocation) {
      setNearbyError("Location access is unavailable in this browser.")
      return
    }

    setNearbyLoading(true)
    setNearbyError("")
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const params = new URLSearchParams({
            lat: String(coords.latitude),
            lon: String(coords.longitude),
            format: "jsonv2",
            addressdetails: "1",
            zoom: "18",
          })
          const response = await fetch(`https://nominatim.openstreetmap.org/reverse?${params}`, {
            headers: { Accept: "application/json" },
          })
          if (!response.ok) throw new Error("Nearby places are temporarily unavailable.")
          const result = (await response.json()) as GeocodingResult
          const nearby = getNearbySuggestions(result)
          setNearbyLocations(nearby)
          setNearbyAnchor(
            result.address?.neighbourhood ??
              result.address?.suburb ??
              result.address?.town ??
              result.address?.city ??
              "",
          )
          if (!nearby.length) setNearbyError("No nearby places were found. Search for a location instead.")
        } catch (error) {
          if (error instanceof Error) setNearbyError(error.message)
        } finally {
          setNearbyLoading(false)
        }
      },
      (error) => {
        setNearbyError(
          error.code === error.PERMISSION_DENIED
            ? "Allow location access to see places near you, or search for a place."
            : "We couldn't find places near you. Search for a place instead.",
        )
        setNearbyLoading(false)
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 0 },
    )
  }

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

  const selectMode = (nextMode: "Buy" | "Rent") => {
    setMode(nextMode)
    setSearchTab(nextMode)
    setShowSaved(false)
    setMobileMenu(false)
    setOpenNavMenu(null)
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
              title={city}
              aria-label={`Choose location. Current location: ${city}`}
              onClick={() => {
                const opening = !locationOpen
                setLocationOpen(opening)
                setLocationError("")
                if (opening) loadNearbyLocations()
              }}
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
                <div className="location-menu-heading">
                  <div>
                    <span className="location-menu-title">Find your place</span>
                    <p>Search by city, locality or PIN code</p>
                  </div>
                  <button
                    className="location-close"
                    type="button"
                    aria-label="Close location search"
                    onClick={() => setLocationOpen(false)}
                  >
                    <X size={17} />
                  </button>
                </div>
                <div className="location-search-box">
                  <Search size={17} />
                  <input
                    autoFocus
                    aria-label="Search cities, areas, localities or PIN codes"
                    value={locationSearch}
                    onChange={(event) => setLocationSearch(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") setLocationOpen(false)
                    }}
                    placeholder="Try Indiranagar or 560001"
                  />
                  {locationSearch && (
                    <button
                      type="button"
                      aria-label="Clear location search"
                      onClick={() => setLocationSearch("")}
                    >
                      <X size={15} />
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  className="current-location-option"
                  onClick={useCurrentLocation}
                  disabled={locating}
                >
                  <LocateFixed size={17} />
                  <span>{locating ? "Finding your location..." : "Use My Current Location"}</span>
                  {locating && <span className="location-spinner" aria-hidden="true" />}
                </button>
                {(locationError || locationLoading || nearbyError || nearbyLoading) && (
                  <p className={locationError || nearbyError ? "location-status location-error" : "location-status"}>
                    {locationError ||
                      nearbyError ||
                      (locationLoading ? "Finding matching places..." : "Finding places near you...")}
                  </p>
                )}
                <span className="location-results-title">
                  {locationSearch
                    ? "Suggested places"
                    : nearbyAnchor
                      ? `Near ${nearbyAnchor}`
                      : "Popular places"}
                </span>
                <div className="location-suggestions" role="listbox" aria-label="Location suggestions">
                  {suggestions.map((item, index) => (
                    <button
                      key={`${item.searchTerm}-${index}`}
                      type="button"
                      className="city-option"
                      role="option"
                      aria-selected={city === item.label}
                      onClick={() => selectLocation(item)}
                    >
                      <MapPin size={15} />
                      <span className="location-suggestion-copy">
                        <strong>{item.label}</strong>
                        <small>{item.detail}</small>
                      </span>
                      <span className="location-suggestion-kind">{item.kind}</span>
                    </button>
                  ))}
                  {!suggestions.length && !locationLoading && (
                    <p className="location-no-results">No matching places yet. Try a nearby city or PIN code.</p>
                  )}
                </div>
                <small className="location-attribution">
                  Place suggestions by{" "}
                  <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
                    OpenStreetMap
                  </a>
                </small>
              </div>
            )}
          </div>

          <nav
            id="main-navigation"
            className={`desktop-nav ${mobileMenu ? "nav-open" : ""}`}
            aria-label="Main navigation"
          >
            <div
              className={`nav-dropdown ${openNavMenu === "buyers" ? "menu-open" : ""}`}
              onMouseEnter={() => setOpenNavMenu("buyers")}
              onMouseLeave={() => setOpenNavMenu(null)}
              onFocus={() => setOpenNavMenu("buyers")}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setOpenNavMenu(null)
                }
              }}
            >
              <button
                type="button"
                className={!showSaved && mode === "Buy" ? "nav-active" : ""}
                aria-haspopup="true"
                aria-expanded={openNavMenu === "buyers"}
                onClick={() => setOpenNavMenu(openNavMenu === "buyers" ? null : "buyers")}
              >
                For Buyers <ChevronDown size={13} />
              </button>
              <div className="nav-dropdown-menu">
                <span className="nav-menu-label">FIND A HOME</span>
                <button type="button" onClick={() => selectMode("Buy")}>Buy a home</button>
                <button type="button" onClick={() => { setCategory("Apartments"); selectMode("Buy") }}>Apartments</button>
                <button type="button" onClick={() => { setCategory("Villas"); selectMode("Buy") }}>Villas</button>
              </div>
            </div>

            <div
              className={`nav-dropdown ${openNavMenu === "tenants" ? "menu-open" : ""}`}
              onMouseEnter={() => setOpenNavMenu("tenants")}
              onMouseLeave={() => setOpenNavMenu(null)}
              onFocus={() => setOpenNavMenu("tenants")}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setOpenNavMenu(null)
                }
              }}
            >
              <button
                type="button"
                className={!showSaved && mode === "Rent" ? "nav-active" : ""}
                aria-haspopup="true"
                aria-expanded={openNavMenu === "tenants"}
                onClick={() => setOpenNavMenu(openNavMenu === "tenants" ? null : "tenants")}
              >
                For Tenants <ChevronDown size={13} />
              </button>
              <div className="nav-dropdown-menu">
                <span className="nav-menu-label">FIND A RENTAL</span>
                <button type="button" onClick={() => selectMode("Rent")}>Explore rental homes</button>
                <button type="button" onClick={() => { setCategory("Apartments"); selectMode("Rent") }}>Rental apartments</button>
              </div>
            </div>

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

            <div
              className={`nav-dropdown ${openNavMenu === "owners" ? "menu-open" : ""}`}
              onMouseEnter={() => setOpenNavMenu("owners")}
              onMouseLeave={() => setOpenNavMenu(null)}
              onFocus={() => setOpenNavMenu("owners")}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setOpenNavMenu(null)
                }
              }}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={openNavMenu === "owners"}
                onClick={() => setOpenNavMenu(openNavMenu === "owners" ? null : "owners")}
              >
                For Owners <ChevronDown size={13} />
              </button>
              <div className="nav-dropdown-menu">
                <span className="nav-menu-label">PROPERTY OWNERS</span>
                <a href="#sell" onClick={() => { setMobileMenu(false); setOpenNavMenu(null) }}>List your property</a>
                <a href="#sell" onClick={() => { setMobileMenu(false); setOpenNavMenu(null) }}>Owner services</a>
              </div>
            </div>

            <div
              className={`nav-dropdown ${openNavMenu === "insights" ? "menu-open" : ""}`}
              onMouseEnter={() => setOpenNavMenu("insights")}
              onMouseLeave={() => setOpenNavMenu(null)}
              onFocus={() => setOpenNavMenu("insights")}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setOpenNavMenu(null)
                }
              }}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={openNavMenu === "insights"}
                onClick={() => setOpenNavMenu(openNavMenu === "insights" ? null : "insights")}
              >
                Insights <ChevronDown size={13} />
              </button>
              <div className="nav-dropdown-menu">
                <span className="nav-menu-label">LOCAL MARKET</span>
                <a href="#top-gainers" onClick={() => { setMobileMenu(false); setOpenNavMenu(null) }}>Top gainers</a>
                <a href="#demand-in-bhubaneswar" onClick={() => { setMobileMenu(false); setOpenNavMenu(null) }}>Buyer demand</a>
              </div>
            </div>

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
                onClick={() => {
                  setLocationOpen(true)
                  useCurrentLocation()
                }}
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
              <button
                className="search-submit"
                type="button"
                aria-label="Search homes"
                onClick={() => document.querySelector(".listings-section")?.scrollIntoView({ behavior: "smooth" })}
              >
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

      <section className="market-insights" aria-label="Bhubaneswar real estate market insights">
        <div className="insights-heading">
          <div>
            <span className="section-kicker">A CLOSER LOOK AT THE MARKET</span>
            <h2>Where the market is moving</h2>
            <p>Example market snapshots for Bhubaneswar. Trends are illustrative, not live data.</p>
          </div>
          <span className="insights-city"><MapPin size={14} /> Bhubaneswar</span>
        </div>

        <section className="gainers-panel" id="top-gainers" aria-labelledby="gainers-title">
          <div className="insight-title-row">
            <div>
              <span className="insight-overline">AREA SPOTLIGHT</span>
              <h3 id="gainers-title">Top gainers</h3>
            </div>
            <span className="insight-period"><TrendingUp size={15} /> Quarterly growth</span>
          </div>
          <div className="gainer-grid">
            {topGainers.map((gainer, index) => (
              <article className={`gainer-card gainer-${gainer.tone}`} key={gainer.area}>
                <span className="gainer-rank">0{index + 1}</span>
                <span className="gainer-type">{gainer.type}</span>
                <h4>{gainer.area}</h4>
                <div className="gainer-growth">
                  <strong>{gainer.growth}</strong>
                  <span>{gainer.period}</span>
                </div>
                <div className="gainer-sparkline" aria-hidden="true">
                  <span /><span /><span /><span /><span /><span /><span />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="demand-panel" id="demand-in-bhubaneswar" aria-labelledby="demand-title">
          <div className="insight-title-row demand-title-row">
            <div>
              <div className="demand-title">
                <h3 id="demand-title">Demand in Bhubaneswar</h3>
                <Info size={17} aria-label="Illustrative search interest data" />
              </div>
              <p>Where home seekers are searching most <span>· Example search interest</span></p>
            </div>
            <button
              className="demand-next"
              type="button"
              aria-label="Scroll to more property types"
              onClick={() => document.getElementById("demand-cards")?.scrollBy({ left: 340, behavior: "smooth" })}
            >
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="demand-carousel" id="demand-cards">
            {demandCategories.map((category) => (
              <article className="demand-card" key={category.name}>
                <h4>{category.name}</h4>
                <p>{category.description}</p>
                <ol>
                  {category.localities.map((locality, index) => (
                    <li key={locality.name}>
                      <div className="demand-locality">
                        <span className="demand-rank">#{index + 1}</span>
                        <span className="demand-name">{locality.name}</span>
                        <span className="demand-percent">{locality.searches}%</span>
                      </div>
                      <span className="demand-bar" style={{ "--demand-width": `${Math.max(9, locality.searches / 12 * 100)}%` } as CSSProperties} />
                    </li>
                  ))}
                </ol>
                <span className="demand-card-foot">Search interest by locality</span>
              </article>
            ))}
          </div>
//testing
          <div className="demand-feedback" aria-live="polite">
            <span>Is this helpful?</span>
            <button
              type="button"
              className={demandFeedback === "yes" ? "feedback-selected" : ""}
              aria-pressed={demandFeedback === "yes"}
              onClick={() => setDemandFeedback("yes")}
            >
              Yes <ThumbsUp size={14} />
            </button>
            <button
              type="button"
              className={demandFeedback === "no" ? "feedback-selected" : ""}
              aria-pressed={demandFeedback === "no"}
              onClick={() => setDemandFeedback("no")}
            >
              No <ThumbsDown size={14} />
            </button>
            {demandFeedback && <small>Thanks for your feedback.</small>}
          </div>
        </section>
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