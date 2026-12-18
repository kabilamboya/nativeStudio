import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BedDouble, Check, ChevronDown, Heart, MapPin, Menu, Ruler, Search, ShieldCheck, Sparkles, X } from 'lucide-react'
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { properties, type Property, type PropertyCategory } from './data/properties'

const categories: Array<'All homes' | 'Buy' | PropertyCategory> = ['All homes', 'Buy', 'For rent', 'For sale', 'Airbnb', 'Apartment', 'Land']
const SavedPropertiesContext = createContext<{ savedIds: string[]; toggleSaved: (id: string) => void }>({ savedIds: [], toggleSaved: () => undefined })

function ScrollToHash() {
  const { pathname, search, hash } = useLocation()

  useEffect(() => {
    if (!hash) return

    const targetId = decodeURIComponent(hash.slice(1))
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [pathname, search, hash])

  return null
}

function readSavedProperties(): string[] {
  try {
    const saved = window.localStorage.getItem('native-studio-saved-properties')
    return saved ? JSON.parse(saved) as string[] : []
  } catch {
    return []
  }
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { savedIds } = useContext(SavedPropertiesContext)
  return (
    <header className="site-header">
      <div className="header-inner wrap">
        <Link className="brand" to="/" aria-label="Native Studio home"><span className="brand-mark">n.</span><span>Native<span className="brand-light"> Studio</span></span></Link>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
          <NavLink to="/?category=Buy#discover" onClick={() => setMenuOpen(false)}>Buy</NavLink>
          <NavLink to="/?category=For%20rent#discover" onClick={() => setMenuOpen(false)}>Rent</NavLink>
          <NavLink to="/?category=Airbnb#discover" onClick={() => setMenuOpen(false)}>Short stays</NavLink>
          <NavLink to="/#services" onClick={() => setMenuOpen(false)}>Our services</NavLink>
        </nav>
        <Link className="saved-link" to="/?saved=1#discover" aria-label={`${savedIds.length} saved properties`}>Saved <Heart size={14} /> <span>{savedIds.length}</span></Link>
        <Link className="header-contact" to="/contact">Let’s talk <ArrowUpRight size={15} /></Link>
      </div>
    </header>
  )
}

function PropertyCard({ property }: { property: Property }) {
  const { savedIds, toggleSaved } = useContext(SavedPropertiesContext)
  const saved = savedIds.includes(property.id)
  return (
    <article className="property-card">
      <Link to={`/property/${property.id}`} className="card-image-link" aria-label={`View ${property.title}`}>
        <img className="card-image" src={property.image} alt={`${property.title} in ${property.location}`} loading="lazy" />
        {property.tag && <span className="image-tag">{property.tag}</span>}
      </Link>
      <button className={`save-button ${saved ? 'is-saved' : ''}`} aria-label={saved ? 'Remove from saved properties' : 'Save property'} aria-pressed={saved} onClick={() => toggleSaved(property.id)}><Heart size={17} fill={saved ? 'currentColor' : 'none'} /></button>
      <div className="card-copy">
        <div className="card-eyebrow"><span>{property.category}</span><span>{property.location}</span></div>
        <div className="card-title-row"><Link to={`/property/${property.id}`}><h3>{property.title}</h3></Link><ArrowUpRight size={18} className="card-arrow" /></div>
        <div className="card-meta">
          {property.beds && <span><BedDouble size={15} /> {property.beds} beds</span>}
          {property.baths && <span>{property.baths} baths</span>}
          <span><Ruler size={14} /> {property.area}</span>
        </div>
        <div className="card-price"><strong>{property.price}</strong><span>{property.priceNote}</span></div>
      </div>
    </article>
  )
}

function HomePage() {
  const { savedIds } = useContext(SavedPropertiesContext)
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const requestedCategory = categories.find((category) => category === searchParams.get('category')) ?? 'All homes'
  const showingSaved = searchParams.get('saved') === '1'
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>(requestedCategory)
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('')
  useEffect(() => setActiveCategory(requestedCategory), [requestedCategory])
  const visibleProperties = useMemo(() => properties.filter((property) => {
    const matchesCategory = activeCategory === 'All homes'
      || (activeCategory === 'Buy' && property.category !== 'For rent' && property.category !== 'Airbnb')
      || property.category === activeCategory
    const haystack = `${property.title} ${property.location} ${property.description}`.toLowerCase()
    return matchesCategory && (!showingSaved || savedIds.includes(property.id)) && (!query || haystack.includes(query.toLowerCase())) && (!location || property.location.toLowerCase().includes(location.toLowerCase()))
  }), [activeCategory, query, location, showingSaved, savedIds])
  const scrollToListings = () => document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' })

  return <>
    <main>
      <section className="hero">
        <img className="hero-photo" src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90" alt="Modern sunlit home surrounded by greenery" />
        <div className="hero-shade" />
        <div className="hero-content wrap">
          <div className="hero-kicker"><span className="kicker-line" />Kisumu, Kenya · A more considered way home</div>
          <h1>Find a place<br />to <em>belong.</em></h1>
          <p>Thoughtful homes, memorable stays, and local guidance across Kisumu and beyond.</p>
          <button className="button button-light" onClick={scrollToListings}>Explore our homes <ArrowDown size={16} /></button>
          <div className="hero-caption"><span>01 / 04</span><span>Homes with a point of view</span></div>
        </div>
        <div className="hero-side-note">Kisumu & beyond <span>—</span> Curated with care</div>
      </section>

      <section className="search-section wrap" aria-label="Search properties">
        <div className="search-label"><Sparkles size={16} /> Find your next chapter</div>
        <div className="search-bar">
          <label className="search-field"><span>What are you looking for?</span><select aria-label="Property type" value={activeCategory} onChange={(event) => setActiveCategory(event.target.value as typeof activeCategory)}>{categories.map((category) => <option key={category}>{category}</option>)}</select><ChevronDown size={16} /></label>
          <label className="search-field location-field"><span>Where?</span><input aria-label="Location" value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Kisumu neighbourhood" /><MapPin size={16} /></label>
          <label className="search-field keyword-field"><span>Search keyword</span><input aria-label="Search keyword" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="e.g. garden, ocean view" /><Search size={16} /></label>
          <button className="search-submit" onClick={scrollToListings} aria-label="Show matching properties"><Search size={19} /></button>
        </div>
      </section>

      <section className="listings-section wrap" id="discover">
        <div className="section-heading">
          <div><p className="eyebrow">A home for every chapter</p><h2>{showingSaved ? <>Your saved <em>places.</em></> : <>Find your <em>kind</em> of place.</>}</h2></div>
          <p className="section-note">From a weekend away to somewhere to put down roots, the right place changes everything.</p>
        </div>
        <div className="category-row" role="group" aria-label="Filter properties by category">
          {categories.map((category) => <button key={category} className={`category-pill ${activeCategory === category ? 'active' : ''}`} onClick={() => setActiveCategory(category)}>{category}</button>)}
          <span className="results-count">{visibleProperties.length} thoughtfully chosen places</span>
        </div>
        {visibleProperties.length ? <div className="property-grid">{visibleProperties.map((property) => <PropertyCard key={property.id} property={property} />)}</div> : <div className="empty-state"><Search size={24} /><h3>{showingSaved ? 'No saved places yet' : 'No places found just yet'}</h3><p>{showingSaved ? 'Tap the heart on any home to keep it here.' : 'Try another neighborhood or search term.'}</p><button className="text-button" onClick={() => { setQuery(''); setLocation(''); setActiveCategory('All homes'); if (showingSaved) navigate('/#discover') }}>Explore all places <ArrowRight size={15} /></button></div>}
        <div className="center-action"><button className="button button-outline" onClick={() => { setQuery(''); setLocation(''); setActiveCategory('All homes'); if (showingSaved) navigate('/#discover') }}>{showingSaved ? 'Browse all properties' : 'View all properties'} <ArrowRight size={16} /></button></div>
      </section>

      <section className="stay-banner" id="stays">
        <div className="stay-image-wrap"><img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85" alt="Warm, design-led living room in a short-stay home" loading="lazy" /><span className="stay-stamp">A little<br />away goes<br /><em>a long way.</em></span></div>
        <div className="stay-copy"><p className="eyebrow">Stay awhile · Kisumu</p><h2>Some places<br />stay with <em>you.</em></h2><p>Find a comfortable base for a lakeside weekend, a business trip, or a longer visit to Kisumu.</p><Link className="text-button" to="/?category=Airbnb#discover">Explore Kisumu stays <ArrowRight size={16} /></Link><div className="stay-footnote">A collection of local homes, thoughtfully selected.</div></div>
      </section>

      <section className="services-section wrap" id="services">
        <div className="section-heading services-heading"><div><p className="eyebrow">Here for the whole journey</p><h2>Good people.<br /><em>Good places.</em></h2></div><p className="section-note">Real estate is personal. So is the way we work—with thoughtful guidance, local knowledge, and care at every step.</p></div>
        <div className="service-grid">
          <article className="service-item"><span className="service-number">01</span><div className="service-icon"><ArrowUpRight /></div><h3>Buy & sell</h3><p>Local market guidance, thoughtful marketing, and support from first conversation to handover.</p><Link to="/contact?interest=Buy%20or%20sell">Make a move <ArrowRight size={14} /></Link></article>
          <article className="service-item"><span className="service-number">02</span><div className="service-icon"><ShieldCheck /></div><h3>Rent & manage</h3><p>Find a suitable home or get support managing a rental in Kisumu.</p><Link to="/contact?interest=Rent%20or%20management">Find a rental <ArrowRight size={14} /></Link></article>
          <article className="service-item"><span className="service-number">03</span><div className="service-icon"><Sparkles /></div><h3>Stay & explore</h3><p>Short stays with the details considered, so you can settle in and enjoy your time in Kisumu.</p><Link to="/?category=Airbnb#discover">Plan a stay <ArrowRight size={14} /></Link></article>
        </div>
      </section>

      <Newsletter />
    </main>
    <Footer />
  </>
}

function PropertyDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { savedIds, toggleSaved } = useContext(SavedPropertiesContext)
  const property = properties.find((item) => item.id === id)
  if (!property) return <main className="not-found wrap"><p className="eyebrow">A little off the map</p><h1>We can’t find that place.</h1><Link className="button button-dark" to="/">Back to homes <ArrowLeft size={16} /></Link></main>
  return <>
    <main className="detail-page wrap">
      <button className="back-link" onClick={() => navigate(-1)}><ArrowLeft size={16} /> Back to places</button>
      <div className="detail-heading"><div><p className="eyebrow">{property.category} <span>·</span> {property.location}</p><h1>{property.title}</h1></div><div className="detail-heading-actions"><div className="detail-price"><strong>{property.price}</strong><span>{property.priceNote}</span></div><button className={`detail-save ${savedIds.includes(property.id) ? 'is-saved' : ''}`} onClick={() => toggleSaved(property.id)} aria-pressed={savedIds.includes(property.id)}><Heart size={16} fill={savedIds.includes(property.id) ? 'currentColor' : 'none'} /> {savedIds.includes(property.id) ? 'Saved' : 'Save place'}</button></div></div>
      <div className="detail-gallery"><img src={property.gallery[0]} alt={`${property.title}, main view`} /><div>{property.gallery.slice(1).map((image, index) => <img key={image} src={image} alt={`${property.title}, view ${index + 2}`} />)}</div></div>
      <div className="detail-layout"><section className="detail-main"><div className="detail-stats">{property.beds && <span><BedDouble /> {property.beds} bedrooms</span>}{property.baths && <span>{property.baths} bathrooms</span>}<span><Ruler /> {property.area}</span><span><MapPin /> {property.location}</span></div><h2>A place to make your own.</h2><p className="detail-description">{property.description}</p><h3>What makes it special</h3><div className="feature-grid">{property.features.map((feature) => <span key={feature}><Check size={16} /> {feature}</span>)}</div><div className="detail-note"><ShieldCheck /><p><strong>A little more peace of mind.</strong><br />Every listing is personally reviewed by our local team.</p></div></section>
        <aside className="contact-card"><p className="eyebrow">Interested in this place?</p><h3>Let’s make it<br /><em>happen.</em></h3><p>Ask us a question, request a viewing, or tell us what you’re looking for in Kisumu.</p><Link className="button button-dark full-button" to={`/contact?property=${encodeURIComponent(property.title)}&interest=${encodeURIComponent(property.category)}`}>Enquire about this place <ArrowUpRight size={16} /></Link></aside>
      </div>
      <section className="related-section"><div className="related-title"><div><p className="eyebrow">Keep looking</p><h2>More places to <em>love.</em></h2></div><Link className="text-button" to="/#discover">See all homes <ArrowRight size={15} /></Link></div><div className="property-grid related-grid">{properties.filter((item) => item.id !== property.id).slice(0, 3).map((item) => <PropertyCard key={item.id} property={item} />)}</div></section>
    </main>
    <Footer />
  </>
}

function ContactPage() {
  const [searchParams] = useSearchParams()
  const property = searchParams.get('property') ?? ''
  const interest = searchParams.get('interest') ?? ''
  const [submitted, setSubmitted] = useState(false)

  return <>
    <main className="contact-page wrap">
      <p className="eyebrow">Native Studio · Kisumu, Kenya</p>
        <div className="contact-page-heading"><div><h1>Let’s find your<br /><em>place.</em></h1><p>Tell us what you’re looking for. Our team can help with buying, renting, land, apartments, and short stays in Kisumu.</p></div><div className="contact-location"><MapPin /><span>Kisumu<br />Kenya</span></div></div>
      <div className="contact-page-grid"><section className="contact-form-panel"><h2>Send an enquiry</h2><p className="form-intro">Share a few details and we’ll be ready to help. Fields marked with * are required.</p>{submitted ? <div className="form-success" role="status"><Check /><div><h3>Thanks for getting in touch.</h3><p>Your enquiry was completed in this website demo. The form is not connected to an inbox yet, so no message has been delivered.</p><Link className="text-button" to="/">Back to exploring <ArrowRight size={15} /></Link></div></div> : <form className="contact-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}><div className="form-field-row"><label>Your name *<input name="name" autoComplete="name" required placeholder="Your name" /></label><label>Email address *<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label></div><div className="form-field-row"><label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="+254 …" /></label><label>I'm interested in<select name="interest" defaultValue={interest}><option value="">Choose a service</option><option>Buy or sell</option><option>For sale</option><option>For rent</option><option>Apartment</option><option>Land</option><option>Airbnb</option><option>Rent or management</option></select></label></div><label>Property of interest<input name="property" defaultValue={property} placeholder="Listing name (optional)" /></label><label>Your message *<textarea name="message" required rows={5} placeholder="Tell us what you're looking for, your preferred area, or when you'd like to view…" /></label><button className="button button-dark" type="submit">Send enquiry <ArrowUpRight size={16} /></button><p className="form-demo-note">Demo website: submissions show a confirmation here but are not sent or stored.</p></form>}</section><aside className="contact-aside"><p className="eyebrow">A local team, here to help</p><h2>Good guidance<br />starts with a<br /><em>conversation.</em></h2><p>Whether you’re moving, investing, or visiting, let’s talk about what matters to you.</p><div className="contact-aside-rule" /><span>Serving Kisumu and surrounding areas</span><Link className="text-button" to="/?category=Buy#discover">Browse available properties <ArrowRight size={15} /></Link></aside></div>
    </main>
    <Footer />
  </>
}

function Footer() {
  return <footer className="site-footer"><div className="footer-main wrap"><div className="footer-brand-block"><Link className="brand footer-brand" to="/"><span className="brand-mark">n.</span><span>Native<span className="brand-light"> Studio</span></span></Link><p>Good homes. Good people.<br />A little more feeling.</p></div><div className="footer-column"><span>Explore Kisumu</span><Link to="/?category=Buy#discover">Homes for sale</Link><Link to="/?category=For%20rent#discover">Homes for rent</Link><Link to="/?category=Airbnb#discover">Short stays</Link><Link to="/?category=Land#discover">Land & plots</Link><Link to="/?category=Apartment#discover">Apartments</Link></div><div className="footer-column"><span>Say hello</span><Link to="/contact">Contact Native Studio</Link><Link to="/#services">Our services</Link><p>Kisumu, Kenya</p></div><div className="footer-motto">Find a place<br />to <em>belong.</em><ArrowUpRight /></div></div><div className="footer-bottom wrap"><span>© 2025 Native Studio. Real estate, with feeling.</span><span>Kisumu, Kenya</span></div></footer>
}

function Newsletter() {
  const [submitted, setSubmitted] = useState(false)
  return <section className="newsletter"><div className="newsletter-inner wrap"><div><p className="eyebrow">Notes from the neighborhood</p><h2>A good thing, <em>now and then.</em></h2><p>New listings, favorite local spots, and a little inspiration for wherever you’re headed.</p></div>{submitted ? <p className="newsletter-success" role="status"><Check size={18} /> Thanks for signing up. This demo form is ready to connect to your mailing list.</p> : <form className="newsletter-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}><label className="sr-only" htmlFor="email">Your email address</label><input id="email" type="email" placeholder="Your email address" required /><button type="submit" aria-label="Subscribe"><ArrowRight /></button></form>}</div></section>
}

export default function App() {
  const [savedIds, setSavedIds] = useState<string[]>(readSavedProperties)
  useEffect(() => {
    try {
      window.localStorage.setItem('native-studio-saved-properties', JSON.stringify(savedIds))
    } catch {
      // Saving is optional when browser storage is unavailable.
    }
  }, [savedIds])
  const toggleSaved = (id: string) => setSavedIds((current) => current.includes(id) ? current.filter((savedId) => savedId !== id) : [...current, id])

  return <SavedPropertiesContext.Provider value={{ savedIds, toggleSaved }}><ScrollToHash /><Header /><Routes><Route path="/" element={<HomePage />} /><Route path="/property/:id" element={<PropertyDetail />} /><Route path="/contact" element={<ContactPage />} /><Route path="*" element={<HomePage />} /></Routes></SavedPropertiesContext.Provider>
}
