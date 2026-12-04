'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { bakeryProducts } from '@/lib/bakery-products'
import { CartLink, MobileWhatsAppLink } from '@/components/global-actions'
import HomeFeaturedProducts from '@/components/home-featured-products'
import MenuPriceCards from '@/components/menu-price-cards'
import { galleryPhotos, teePortrait, teePortraitCloseup } from '@/lib/product-gallery'
import {
  ArrowUpRight,
  MapPin,
  Menu,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react'

const whatsappUrl = 'https://wa.me/27678106965'
const bakingClassesMessage = "Hello Tee's Warm Delights! I am interested in joining your baking classes. Please let me know how I can join and get more information."
const bakingClassesWhatsAppUrl = `${whatsappUrl}?text=${encodeURIComponent(bakingClassesMessage)}`

const brandImages = {
  logo: '/images/tee-warm-delights-logo.png',
  tote: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-01%20at%2017.24.12%20%281%29-b3BVbRXJLkGaD1DcEEk4F3nrqsabaw.jpeg',
  moved: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-01%20at%2017.24.09-P1RUsjcQWOZ24OutGcqhgOeU8InRNt.jpeg',
  biscuitJournal: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-01%20at%2017.24.13-Pr9bzR23ChSmQFvG8H1Ez35mW2yEtu.jpeg',
  classPoster: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-01%20at%2017.24.04-tRqnWe7b8ERLNurSVyBY50Kdou634j.jpeg',
  classMenu: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-01%20at%2017.24.12-72DFBnW4FSjrUXhTnlQEclWbSc1TwO.jpeg',
  sconeMenu: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-01%20at%2017.24.10-ISSihAmxr7A6nKuYq6PVAnnt5RiOlM.jpeg',
  muffinMenu: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-01%20at%2017.24.10%20%281%29-z1NtUIbhWuFU7b0SMT3pRFfop1jfCC.jpeg',
  ebookOffer: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-01%20at%2017.23.38-ycSmrIqy24fMKmCAc8W8WonkJQ2AIx.jpeg',
}

const biscuitPrices = {
  caption: 'Biscuits & snowballs',
  columns: ['Product', '3L Box', '6L Box', '10L Bucket', '20L Bucket'],
  rows: [
    ['Assorted biscuits (8 flavours)', 'R350', 'R650', 'R1,050', 'R1,950'],
    ['Jam tarts', 'R350', 'R650', 'R1,050', 'R1,900'],
    ['Milky shortbread', 'R300', 'R550', 'R900', 'R1,650'],
    ['Ginger biscuits', 'R300', 'R550', '—', '—'],
    ['Coconut oat crunchies', 'R350', 'R650', 'R1,000', 'R1,850'],
    ['Choc coconut creams', 'R450', 'R850', 'R1,350', 'R2,100'],
    ['Melting moments', 'R280', 'R500', 'R800', 'R1,500'],
    ["Tee's assorted choc creams", 'R500', 'R900', 'R1,400', 'R2,600'],
    ['Snowballs with cream', 'R280', 'R520', '—', '—'],
  ],
}

const muffinPrices = {
  caption: 'Muffin flavours',
  columns: ['Flavour', '3L Box', '5L Bucket', '10L Bucket', '20L Bucket'],
  rows: [
    ['Chocolate', 'R320', 'R500', 'R900', 'R1,650'],
    ['Lemon blueberry', 'R370', 'R580', 'R1,050', 'R1,950'],
    ['Red velvet', 'R350', 'R550', 'R1,000', 'R1,850'],
    ['Vanilla', 'R300', 'R470', 'R850', 'R1,600'],
  ],
}

const assortedMuffinPrices = {
  caption: 'Assorted muffins (3 flavours)',
  columns: ['Size', 'Price'],
  rows: [['6L Box', 'R650'], ['10L Bucket', 'R1,150'], ['20L Bucket', 'R2,100']],
}

const queenCakePrices = {
  caption: 'Queen cakes',
  columns: ['Size', 'Price'],
  rows: [['3L Box', 'R300'], ['6L Box', 'R550'], ['10L Bucket', 'R850'], ['20L Bucket', 'R1,600']],
}

const sconePrices = {
  caption: 'Scone flavours',
  columns: ['Flavour', '3L Box', '6L Box', '10L Bucket', '20L Bucket'],
  rows: [
    ['Coconut', 'R300', 'R480', 'R750', 'R1,400'],
    ['Apple cinnamon', 'R310', 'R500', 'R780', 'R1,450'],
    ['Lemon blueberry', 'R300', 'R480', 'R750', 'R1,400'],
    ['Lemon poppyseed', 'R290', 'R460', 'R720', 'R1,350'],
    ['Vanilla custard', 'R290', 'R460', 'R720', 'R1,350'],
    ['Orange cinnamon', 'R300', 'R500', 'R750', 'R1,400'],
    ['Vanilla custard & condensed milk', 'R320', 'R520', 'R800', 'R1,500'],
    ['Plain scones', 'R280', 'R450', 'R700', 'R1,300'],
  ],
}

const assortedSconePrices = {
  caption: '3-flavour assorted scones',
  columns: ['Size', 'Price'],
  rows: [['6L Box', 'R550'], ['10L Bucket', 'R850'], ['20L Bucket', 'R1,600']],
}

const treatBoxPrices = {
  caption: 'Treat boxes',
  columns: ['Box', 'Includes', 'Price'],
  rows: [
    ['Box 1 · 6L', 'Plain scones · muffins · melting moments', 'R550'],
    ['Box 2 · 6L', 'Jam tarts · plain scones · snowballs', 'R580'],
    ['Box 3 · 10L', 'Plain scones · muffins · jam tarts · snowballs', 'R850'],
  ],
}

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Our Story', href: '/our-story' },
  { label: 'Baked Goods', href: '/catalogue' },
  { label: 'eBooks', href: '/catalogue#recipe-ebooks' },
  { label: 'Get in Touch', href: '/contact' },
]

const menuSections: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: 'Shop',
    links: [
      { label: 'Baked Goods', href: '/catalogue' },
      { label: 'eBooks', href: '/catalogue#recipe-ebooks' },
    ],
  },
  {
    title: 'About Tee',
    links: [
      { label: 'Our Story', href: '/our-story' },
      { label: 'Get in Touch', href: '/contact' },
    ],
  },
]

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('is-visible')
          observer.unobserve(element)
        }
      },
      { threshold: 0.12 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-controls="primary-navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
      <Link className="wordmark" href="/" aria-label="Tee's Warm Delights home">
        <span className="wordmark-logo" role="img" aria-label="Tee's Warm Delights logo" style={{ backgroundImage: `url("${brandImages.logo}")` }} />
      </Link>
      {menuOpen && <button className="menu-backdrop" type="button" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)} />}
      <nav id="primary-navigation" className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation" aria-hidden={!menuOpen}>
        <div className="main-nav-intro">
          <span>TEE&apos;S WARM DELIGHTS</span>
          <p>Find something lovely.</p>
        </div>
        <Link className="main-nav-home" href="/" onClick={() => setMenuOpen(false)}>Home</Link>
        {menuSections.map((section) => (
          <div className="main-nav-section" key={section.title}>
            <p>{section.title}</p>
            {section.links.map((item) => item.external
              ? <a className="main-nav-link main-nav-classes" href={item.href} key={item.href} target="_blank" rel="noreferrer">{item.label}<ArrowUpRight size={15} aria-hidden="true" /></a>
              : <Link className="main-nav-link" href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>{item.label}</Link>)}
          </div>
        ))}
        <div className="main-nav-section">
          <p>Classes</p>
          <a className="main-nav-link main-nav-classes" href={bakingClassesWhatsAppUrl} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>Baking Classes<ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </nav>
      <div className="header-actions">
        <MobileWhatsAppLink />
        <CartLink />
      </div>
    </header>
  )
}

function Hero() {
  const heroPhoto = galleryPhotos[29]

  return (
    <section className="hero hero-editorial" id="home">
      <Header />
      <div className="hero-banner page-width">
        <Image src={heroPhoto.src} alt={heroPhoto.alt} fill unoptimized priority sizes="(max-width: 760px) 100vw, 88vw" />
        <div className="hero-banner-copy">
          <p className="eyebrow eyebrow-light"><span /> BAKED WITH LOVE · SPRINGS</p>
          <h1>Good things,<br /><em>made to share.</em></h1>
          <p className="hero-banner-description">Homemade biscuits, scones, cookies and more, baked with care by Tee.</p>
          <Link className="button button-cream" href="/our-delights">
            Explore our delights <ArrowUpRight size={16} strokeWidth={1.5} />
          </Link>
        </div>
        <span className="hero-banner-note">SMALL-BATCH BAKING · SELCOURT ESTATE</span>
      </div>
      <div className="hero-bottomline page-width">
        <span>MADE WITH CARE IN SPRINGS, SOUTH AFRICA</span>
        <Link href="/menu-prices">VIEW 2026 MENU &amp; PRICES <ArrowUpRight size={13} aria-hidden="true" /></Link>
      </div>
    </section>
  )
}


function Welcome() {
  return (
    <section className="welcome section-pad" id="welcome">
      <div className="welcome-grid page-width">
        <Reveal className="welcome-photo-wrap">
          <div className="welcome-photo-frame">
            <Image src={brandImages.tote} alt="Tee's Warm Delights logo printed on the bakery's cream tote bag" fill unoptimized sizes="(max-width: 760px) 90vw, 46vw" style={{ objectPosition: '50% 50%', transform: 'scale(1.08)' }} />
          </div>
          <div className="photo-note"><span>MADE IN SMALL BATCHES</span><Sparkles className="note-flower" size={17} strokeWidth={1.3} aria-hidden="true" /></div>
          <div className="photo-number">01 <span>/ A WARM WELCOME</span></div>
        </Reveal>
        <Reveal className="welcome-copy">
          <p className="eyebrow"><span /> A WARM WELCOME</p>
          <h2>A Little Taste of <em>Homemade</em> Happiness.</h2>
          <p className="body-copy">Discover freshly prepared treats, delicious flavours and memorable baking experiences. At Tee&apos;s Warm Delights, every creation is made with passion and love.</p>
          <p className="body-copy body-copy-small">From the first stir to the last little crumb, we believe the best things are made to be shared.</p>
          <Link className="text-link" href="/our-story">A little about us <ArrowUpRight size={15} strokeWidth={1.5} /></Link>
        </Reveal>
      </div>
    </section>
  )
}

export function Delights() {
  return (
    <section className="delights section-pad" id="delights">
      <div className="page-width">
        <Reveal className="section-heading delights-heading">
          <div>
            <p className="eyebrow"><span /> THE GOOD THINGS</p>
            <h2>A box of <em>little joys.</em></h2>
          </div>
          <p className="section-intro">A few of our much-loved homemade delights, ready to make an ordinary day feel a little more special.</p>
        </Reveal>
        <div className="treat-grid">
          {bakeryProducts.map((treat, index) => (
            <Reveal className={`treat-item treat-item-${index + 1}`} key={treat.slug}>
              <Link className="treat-card" href={`/delights/${treat.slug}`} aria-label={`Explore ${treat.title} with its animated 3D model`}>
                <div className="treat-image">
                  <Image src={treat.image} alt={treat.alt} fill unoptimized loading={index === 0 ? 'eager' : 'lazy'} sizes="(max-width: 600px) 46vw, (max-width: 1000px) 30vw, 22vw" style={{ objectPosition: treat.position, transform: `scale(${treat.scale})`, transformOrigin: treat.position }} />
                  <span className="treat-arrow"><ArrowUpRight size={17} strokeWidth={1.5} /></span>
                </div>
                <div className="treat-details"><span className="treat-index">0{index + 1}</span><div><h3>{treat.title}</h3><p>{treat.note}</p></div></div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="treat-notes">
          <div><span>BISCUIT TIN FAVOURITES</span><p>Jam tarts · milky shortbread · ginger biscuits · coconut oat crunchies · chocolate coconut creams · melting moments</p></div>
          <div><span>FROM THE OVEN</span><p>Muffins in different flavours · queen cakes · plain and flavoured scones · snowballs with cream</p></div>
        </div>
        <div className="delight-footer"><span>GOOD THINGS TAKE A LITTLE LOVE.</span><Link className="text-link" href="/menu-prices">See menu &amp; prices <ArrowUpRight size={15} strokeWidth={1.5} /></Link></div>
      </div>
    </section>
  )
}

function PriceTable({ table }: { table: { caption: string; columns: string[]; rows: string[][] } }) {
  return <MenuPriceCards table={table} />
}

export function MenuPrices() {
  return (
    <section className="menu-prices section-pad" id="menu">
      <div className="page-width">
        <Reveal className="section-heading menu-heading">
          <div><p className="eyebrow"><span /> FROM TEE&apos;S KITCHEN</p><h2>Good things, <em>made to share.</em></h2></div>
          <p className="section-intro">Browse the bakery&apos;s 2026 prices for biscuits, muffins, queen cakes, scones and sharing treat boxes. Listed packaging is included; collection or delivery is arranged separately.</p>
        </Reveal>
        <div className="menu-accordion">
          <details className="menu-group" open>
            <summary><span className="menu-group-number">01</span><span>Biscuits &amp; snowballs</span><span className="menu-summary-note">9 favourites</span></summary>
            <PriceTable table={biscuitPrices} />
          </details>
          <details className="menu-group">
            <summary><span className="menu-group-number">02</span><span>Muffins &amp; queen cakes</span><span className="menu-summary-note">Flavours &amp; sizes</span></summary>
            <PriceTable table={muffinPrices} />
            <div className="menu-subtables"><PriceTable table={assortedMuffinPrices} /><PriceTable table={queenCakePrices} /></div>
          </details>
          <details className="menu-group">
            <summary><span className="menu-group-number">03</span><span>Flavoured &amp; plain scones</span><span className="menu-summary-note">8 flavours</span></summary>
            <PriceTable table={sconePrices} />
            <PriceTable table={assortedSconePrices} />
          </details>
          <details className="menu-group">
            <summary><span className="menu-group-number">04</span><span>Treat boxes</span><span className="menu-summary-note">3 ready-to-share boxes</span></summary>
            <PriceTable table={treatBoxPrices} />
          </details>
        </div>
        <section className="ordering-information" aria-labelledby="ordering-information-title">
          <h3 id="ordering-information-title">Ordering information</h3>
          <ul>
            <li>Prices apply to the sizes shown on the 2026 price list.</li>
            <li>Prices include the baked goods and listed packaging.</li>
            <li>Collection or delivery is arranged separately.</li>
            <li>Please place larger orders in advance; products are made to order for freshness.</li>
          </ul>
        </section>
        <p className="menu-disclaimer">Prices are shown as listed on the supplied 2026 sheets. Please confirm current prices and availability when ordering.</p>
        <a className="button button-dark menu-order" href={`${whatsappUrl}?text=${encodeURIComponent('Hello Tee\'s Warm Delights, I\'d like to ask about your menu and prices.')}`} target="_blank" rel="noreferrer">Ask about an order <ArrowUpRight size={16} strokeWidth={1.5} /></a>
      </div>
    </section>
  )
}


export function About() {
  return (
    <section className="about about-story section-pad" id="about">
      <div className="page-width about-story-grid">
        <Reveal className="about-story-photo-gallery">
          <div className="about-story-photo about-story-photo-main">
            <Image src={teePortrait.src} alt={teePortrait.alt} fill unoptimized sizes="(max-width: 760px) 60vw, 30vw" />
            <span>TEE · TIYISELANI MALULEKE</span>
          </div>
          <div className="about-story-photo about-story-photo-closeup">
            <Image src={teePortraitCloseup.src} alt={teePortraitCloseup.alt} fill unoptimized sizes="(max-width: 760px) 35vw, 18vw" />
            <span>MEET TEE</span>
          </div>
        </Reveal>
        <Reveal className="about-story-copy">
          <p className="eyebrow"><span /> MEET TEE</p>
          <h1>Made from a <em>dream.</em></h1>
          <p>Tee, formally known as Tiyiselani Maluleke, is a self-taught baker whose journey is guided by a dream, a deep passion and a genuine love for baking.</p>
          <p>In recent years, Tee began turning that love into something meaningful. Through patience, practice, creativity and a willingness to keep learning, she has grown her skills one bake at a time—creating homemade treats that bring people together.</p>
          <p>What started as a personal dream has grown into Tee&apos;s Warm Delights, supported by a community of more than 100,000 followers and supporters across social media. Their encouragement reflects the joy people find in her creations and the care she puts into every batch.</p>
          <p>Today, the brand represents more than baked goods. It is a story of determination, creativity and the courage to follow a dream, shared through warm moments and something delicious on the table.</p>
          <div className="about-signoff"><Sparkles className="signoff-flower" size={18} strokeWidth={1.3} aria-hidden="true" /><span>Thank you for being part of the journey.</span></div>
        </Reveal>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="contact section-pad" id="contact">
      <div className="contact-inner page-width">
        <Reveal className="contact-copy">
          <p className="eyebrow eyebrow-light"><span /> LET&apos;S MAKE SOMETHING DELICIOUS</p>
          <h2>Something on<br />your <em>mind?</em></h2>
          <p>For orders, class enquiries or a little more information, we&apos;d love to hear from you.</p>
          <a className="button button-cream contact-button" href={whatsappUrl} target="_blank" rel="noreferrer">
            <MessageCircle size={17} strokeWidth={1.6} /> WhatsApp Tee&apos;s <ArrowUpRight size={16} strokeWidth={1.5} />
          </a>
          <span className="contact-number">067 810 6965</span>
        </Reveal>
        <Reveal className="contact-details">
          <div className="contact-detail"><span className="detail-number">01</span><div><span className="detail-label">FIND US</span><p><MapPin size={16} strokeWidth={1.5} /> Selcourt Estate<br /><span className="address-indent">Springs, South Africa</span></p></div></div>
          <div className="contact-detail"><span className="detail-number">02</span><div><span className="detail-label">ORDERS & ENQUIRIES</span><a href={whatsappUrl} target="_blank" rel="noreferrer">Chat with us on WhatsApp <ArrowUpRight size={14} strokeWidth={1.5} /></a></div></div>
          <div className="social-links" aria-label="Tee’s Warm Delights social media">
            <a href="https://www.instagram.com/tees_warmdelights" target="_blank" rel="noreferrer"><img src="https://thesvg.org/icons/instagram/default.svg" alt="" /><span>Instagram</span><strong>@tees_warmdelights</strong></a>
            <a href="https://www.facebook.com/search/top?q=Tee%27s%20Warm%20Delights" target="_blank" rel="noreferrer"><img src="https://thesvg.org/icons/facebook/default.svg" alt="" /><span>Facebook</span><strong>Tee&apos;s Warm Delights</strong></a>
            <a href="https://www.tiktok.com/@tees_warm_delghts" target="_blank" rel="noreferrer"><img src="https://thesvg.org/icons/tiktok/default.svg" alt="" /><span>TikTok</span><strong>@tees_warm_delghts</strong></a>
          </div>
          <p className="collection-note">Collection and delivery arrangements are made separately. Please get in touch to discuss what works for you.</p>
        </Reveal>
      </div>
      <div className="contact-footer page-width"><span>TEE&apos;S WARM DELIGHTS</span><span>MADE WITH CARE IN SPRINGS, SOUTH AFRICA</span></div>
    </section>
  )
}

function HomeDestinations() {
  const destinations = [
    { label: 'Baked Goods', href: '/catalogue' },
    { label: 'Menu & Prices', href: '/menu-prices' },
    { label: 'Our Story', href: '/our-story' },
    { label: 'Scenes', href: '/scenes' },
    { label: 'Get in Touch', href: '/contact' },
  ]

  return (
    <section className="home-pathways section-pad" aria-labelledby="home-pathways-title">
      <div className="page-width">
        <div className="home-pathways-heading">
          <p className="eyebrow"><span /> A LITTLE MORE TO EXPLORE</p>
          <h2 id="home-pathways-title">Find your <em>something lovely.</em></h2>
        </div>
        <div className="home-path-grid">
          {destinations.map((destination, index) => (
            <Link className="home-path-card" href={destination.href} key={destination.href}>
              <span className="home-path-index">0{index + 1}</span>
              <span className="home-path-label">{destination.label}</span>
              <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function BakeryPageFrame({ children }: { children: React.ReactNode }) {
  return (
    <main className="bakery-site bakery-route">
      <Header />
      {children}
      <footer className="route-footer">
        <div className="page-width route-footer-inner">
          <div>
            <Link className="route-footer-brand" href="/">TEE&apos;S WARM DELIGHTS</Link>
            <p>Made with care in Springs, South Africa.</p>
          </div>
          <nav aria-label="Footer navigation">
            {navItems.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
            <a href={bakingClassesWhatsAppUrl} target="_blank" rel="noreferrer">Baking Classes</a>
          </nav>
        </div>
      </footer>
    </main>
  )
}

function BakingClassesInvite() {
  const [isVisible, setIsVisible] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLElement>(null)

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem('tee-baking-classes-invite-seen')) return
    } catch {
      return
    }

    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem('tee-baking-classes-invite-seen', 'true')
      } catch {
        return
      }
      setIsVisible(true)
    }, 5000)

    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const previousFocus = document.activeElement as HTMLElement | null
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeButtonRef.current?.click()
        return
      }

      if (event.key !== 'Tab') return
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previousFocus?.focus()
    }
  }, [isVisible])

  function closeInvite() {
    if (isClosing) return
    setIsClosing(true)
    window.setTimeout(() => setIsVisible(false), 220)
  }

  if (!isVisible) return null

  return (
    <div
      className={`baking-invite-overlay${isClosing ? ' is-closing' : ''}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeInvite()
      }}
    >
      <section
        ref={dialogRef}
        className="baking-invite-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="baking-invite-title"
        aria-describedby="baking-invite-description"
      >
        <button
          ref={closeButtonRef}
          className="baking-invite-close"
          type="button"
          aria-label="Close baking classes invitation"
          onClick={closeInvite}
        >
          <X size={18} strokeWidth={1.6} />
        </button>
        <div className="baking-invite-image">
          <Image src="/images/baking-studio.webp" alt="Freshly baked treats ready to share" fill sizes="(max-width: 600px) 100vw, 260px" />
          <span className="baking-invite-image-note"><Sparkles size={14} strokeWidth={1.4} /> LEARN · BAKE · CREATE</span>
        </div>
        <div className="baking-invite-copy">
          <p className="eyebrow"><span /> A LITTLE SOMETHING LOVELY</p>
          <h2 id="baking-invite-title">Want to join <em>Baking Classes?</em></h2>
          <p id="baking-invite-description">Ready to learn, bake and create something delicious? Join Tee&apos;s Warm Delights for a fun baking experience. Contact us on WhatsApp to find out how to join!</p>
          <div className="baking-invite-actions">
            <a className="button baking-invite-join" href={bakingClassesWhatsAppUrl} target="_blank" rel="noreferrer">
              JOIN NOW <ArrowUpRight size={16} strokeWidth={1.6} />
            </a>
            <button className="button baking-invite-later" type="button" onClick={closeInvite}>ANOTHER TIME</button>
          </div>
          <span className="baking-invite-number">067 810 6965 · SPRINGS, SOUTH AFRICA</span>
        </div>
      </section>
    </div>
  )
}

export default function BakeryHomepage() {
  return (
    <main className="bakery-site">
      <Hero />
      <HomeFeaturedProducts />
      <Welcome />
      <HomeDestinations />
      <BakingClassesInvite />
    </main>
  )
}
