'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { bakeryProducts } from '@/lib/bakery-products'
import { CartLink, MobileWhatsAppLink } from '@/components/global-actions'
import { useCart, parseRand } from '@/components/cart-provider'
import { galleryPhotos, productImageByCategory, teePortrait, teePortraitCloseup } from '@/lib/product-gallery'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Menu,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react'

const whatsappUrl = 'https://wa.me/27678106965'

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

const showcases = [
  {
    title: 'Assorted biscuits',
    eyebrow: 'A LITTLE SOMETHING SWEET',
    image: productImageByCategory.biscuits,
    imagePosition: '50% 53%',
    imageScale: 1.08,
    alt: galleryPhotos[17].alt,
    color: '#f5e6e2',
  },
  {
    title: 'Berry scones',
    eyebrow: 'FRESH FROM THE OVEN',
    image: galleryPhotos[15].src,
    imagePosition: '50% 55%',
    imageScale: 1.08,
    alt: galleryPhotos[15].alt,
    color: '#f8f1e8',
  },
  {
    title: 'Colourful cookies',
    eyebrow: 'A LITTLE JOY IN EVERY BITE',
    image: productImageByCategory.cookies,
    imagePosition: '50% 54%',
    imageScale: 1.08,
    alt: galleryPhotos[19].alt,
    color: '#f0e3df',
  },
  {
    title: 'Chocolate biscuits',
    eyebrow: 'COCOA AND CRUMB',
    image: productImageByCategory.chocolate,
    imagePosition: '43% 55%',
    imageScale: 1.08,
    alt: galleryPhotos[20].alt,
    color: '#f6eee3',
  },
  {
    title: 'Hot cross buns',
    eyebrow: 'BAKED FOR SHARING',
    image: productImageByCategory.hotCrossBuns,
    imagePosition: '50% 54%',
    imageScale: 1.08,
    alt: galleryPhotos[29].alt,
    color: '#f4e7e8',
  },
]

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
  { label: 'Our delights', href: '/our-delights' },
  { label: 'Catalogue', href: '/catalogue' },
  { label: 'Menu & prices', href: '/menu-prices' },
  { label: 'Our story', href: '/our-story' },
  { label: 'Scenes', href: '/scenes' },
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
      <Link className="wordmark" href="/" aria-label="Tee's Warm Delights home">
        <span className="wordmark-logo" role="img" aria-label="Tee's Warm Delights logo" style={{ backgroundImage: `url("${brandImages.logo}")` }} />
      </Link>
      <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</Link>
        ))}
        <Link className="nav-contact" href="/contact" onClick={() => setMenuOpen(false)}>
          Get in touch <ArrowUpRight size={14} strokeWidth={1.6} />
        </Link>
      </nav>
      <div className="header-actions">
        <MobileWhatsAppLink />
        <CartLink />
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  )
}

function easeTurn(value: number) {
  const x1 = 0.42
  const x2 = 0.58
  let parameter = value

  for (let iteration = 0; iteration < 5; iteration += 1) {
    const inverse = 1 - parameter
    const curveX = 3 * inverse * inverse * parameter * x1 + 3 * inverse * parameter * parameter * x2 + parameter ** 3
    const slope = 3 * inverse * inverse * x1 + 6 * inverse * parameter * (x2 - x1) + 3 * parameter * parameter * (1 - x2)
    if (Math.abs(slope) < 0.0001) break
    parameter -= (curveX - value) / slope
  }

  const inverse = 1 - parameter
  return 3 * inverse * parameter * parameter + parameter ** 3
}

function blendColors(start: string, end: string, progress: number) {
  const from = start.match(/[\da-f]{2}/gi)?.map((part) => Number.parseInt(part, 16)) ?? [0, 0, 0]
  const to = end.match(/[\da-f]{2}/gi)?.map((part) => Number.parseInt(part, 16)) ?? [0, 0, 0]
  const channels = from.map((channel, index) => Math.round(channel + (to[index] - channel) * progress))
  return `rgb(${channels.join(', ')})`
}

function RotatingShowcase({
  activeIndex,
  onActiveIndexChange,
  heroRef,
}: {
  activeIndex: number
  onActiveIndexChange: (index: number) => void
  heroRef: React.RefObject<HTMLElement | null>
}) {
  const stageRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const stage = stageRef.current
    const ring = ringRef.current
    const hero = heroRef.current
    if (!stage || !ring || !hero) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hold = reducedMotion ? 3000 : 1400
    const turn = reducedMotion ? 1 : 500
    const cycle = hold + turn
    let step = 0
    let lastActiveIndex = 0
    let phaseStart = performance.now()
    let previousFrame = phaseStart
    let stageWidth = stage.clientWidth
    let stageHeight = stage.clientHeight
    let frame = 0

    const measure = () => {
      stageWidth = stage.clientWidth
      stageHeight = stage.clientHeight
    }

    const draw = (position: number, currentStep: number, progress: number) => {
      const centerX = stageWidth * 0.52
      const centerY = stageHeight * 0.06
      const radius = stageWidth * 0.366
      const diameter = Math.min(stageWidth * 0.47, 330)
      const nextStep = (currentStep + 1) % showcases.length
      const background = blendColors(showcases[currentStep].color, showcases[nextStep].color, progress)
      hero.style.setProperty('--hero-tone', background)
      ring.style.left = `${centerX}px`
      ring.style.top = `${centerY}px`
      ring.style.transform = `translate(-50%, -50%) rotate(${position * 72}deg)`

      showcases.forEach((_, index) => {
        const card = cardRefs.current[index]
        if (!card) return

        let difference = ((index - position) % showcases.length + showcases.length) % showcases.length
        if (difference >= showcases.length / 2) difference -= showcases.length
        const angle = (90 - difference * 72) * (Math.PI / 180)
        const distance = Math.abs(difference)
        const smallRatio = 0.54
        const scale = distance <= 1
          ? 1 + (smallRatio - 1) * distance
          : smallRatio - (distance - 1) * 0.08
        const x = centerX + radius * Math.cos(angle)
        const y = centerY + radius * Math.sin(angle)

        card.style.left = `${x}px`
        card.style.top = `${y}px`
        card.style.width = `${diameter}px`
        card.style.zIndex = `${4 + Math.round(100 - distance * 20)}`
        card.style.transform = `translate(-50%, -50%) scale(${scale})`
      })
    }

    const update = (now: number) => {
      if (now - previousFrame > 250) phaseStart = now
      previousFrame = now

      let elapsed = now - phaseStart
      while (elapsed >= cycle) {
        step = (step + 1) % showcases.length
        phaseStart += cycle
        elapsed = now - phaseStart
      }

      const progress = reducedMotion ? 0 : elapsed < hold ? 0 : easeTurn(Math.min(1, (elapsed - hold) / turn))
      const position = step + progress
      const nextActiveIndex = reducedMotion ? step : (step + (progress >= 0.5 ? 1 : 0)) % showcases.length
      if (nextActiveIndex !== lastActiveIndex) {
        lastActiveIndex = nextActiveIndex
        onActiveIndexChange(nextActiveIndex)
      }

      draw(position, step, progress)
      frame = window.requestAnimationFrame(update)
    }

    measure()
    window.addEventListener('resize', measure)
    if (reducedMotion) {
      draw(0, 0, 0)
      const interval = window.setInterval(() => {
        step = (step + 1) % showcases.length
        lastActiveIndex = step
        onActiveIndexChange(step)
        draw(step, step, 0)
      }, 3000)
      return () => {
        window.removeEventListener('resize', measure)
        window.clearInterval(interval)
      }
    }

    frame = window.requestAnimationFrame(update)
    return () => {
      window.removeEventListener('resize', measure)
      window.cancelAnimationFrame(frame)
    }
  }, [heroRef, onActiveIndexChange])

  return (
    <div ref={stageRef} className="showcase-stage" aria-label="Rotating showcase of bakery treats, classes, and recipes">
      <div className="turntable-shadow" aria-hidden="true" />
      <div ref={ringRef} className="turntable" aria-hidden="true">
        <span className="turntable-inlay" />
      </div>
      {showcases.map((item, index) => (
        <div
          className={`showcase-card${index === activeIndex ? ' is-featured' : ''}`}
          key={item.title}
          ref={(element) => { cardRefs.current[index] = element }}
          aria-hidden={index !== activeIndex}
          style={{ '--card-tint': item.color } as React.CSSProperties}
        >
          <div className="showcase-photo">
            <Image src={item.image} alt={item.alt} fill unoptimized sizes="(max-width: 700px) 48vw, 330px" priority={index === 0} style={{ objectPosition: item.imagePosition, transform: `scale(${item.imageScale})`, transformOrigin: item.imagePosition }} />
          </div>
        </div>
      ))}
      <span className="stage-caption">FRESHLY MADE · ALWAYS WITH LOVE</span>
    </div>
  )
}

function Hero() {
  const [activeIndex, setActiveIndex] = useState(0)
  const heroRef = useRef<HTMLElement>(null)
  const active = showcases[activeIndex]

  return (
    <section ref={heroRef} className="hero" id="home" style={{ '--hero-tone': showcases[0].color } as React.CSSProperties}>
      <div className="hero-grain" aria-hidden="true" />
      <Header />
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span /> BAKED WITH LOVE</p>
          <h1>
            <span className="sr-only">Tee&apos;s Warm Delights</span>
            <span className="hero-brand-image" aria-hidden="true" style={{ backgroundImage: `url("${brandImages.logo}")` }} />
          </h1>
          <p className="hero-tagline">Where every bite is made with love.</p>
          <div className="active-category" aria-live="polite" aria-atomic="true">
            <span className="category-rule" />
            <div key={active.title} className="category-copy">
              <span>{active.eyebrow}</span>
              <strong>{active.title}</strong>
            </div>
          </div>
          <Link className="button button-dark hero-button" href="/our-delights">
            Explore our delights <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
          <Link className="scroll-cue" href="/our-story"><span>SCROLL TO DISCOVER</span><ArrowDown size={13} strokeWidth={1.5} /></Link>
        </div>
        <RotatingShowcase activeIndex={activeIndex} onActiveIndexChange={setActiveIndex} heroRef={heroRef} />
        <div className="hero-stamp" aria-hidden="true"><span>SMALL BATCH</span><Sparkles size={19} strokeWidth={1.3} /><span>MADE WITH LOVE</span></div>
      </div>
      <div className="hero-bottomline"><span>SELCOURT ESTATE · SPRINGS, SOUTH AFRICA</span><span>HOMEMADE HAPPINESS, EVERY DAY</span></div>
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
  const { addItem } = useCart()
  const caption = table.caption.toLowerCase()
  const image = ['scone', 'muffin', 'queen cake'].some((term) => caption.includes(term)) ? productImageByCategory.scones : productImageByCategory.biscuits

  return (
    <div className="menu-table-scroll" tabIndex={0} aria-label={`Scrollable ${table.caption} price table`}>
      <table className={`menu-table${table.caption === 'Treat boxes' ? ' menu-table-treat-boxes' : ''}`}>
        <caption>{table.caption}</caption>
        <thead><tr>{table.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
        <tbody>{table.rows.map((row) => {
          const label = row[0].toLowerCase()
          const rowImage = label.includes('scone') ? productImageByCategory.scones : label.includes('snowball') ? productImageByCategory.snowballs : label.includes('ginger') ? productImageByCategory.ginger : label.includes('choc') ? productImageByCategory.chocolate : label.includes('shortbread') ? productImageByCategory.shortbread : label.includes('oat') ? productImageByCategory.oats : image
          return <tr key={row[0]}>{row.map((cell, index) => {
            if (index === 0) return <th scope="row" key={`${row[0]}-${index}`}><span className="price-product-name"><Image src={rowImage} alt="" width={36} height={36} unoptimized />{cell}</span></th>
            const isPrice = cell.trim().startsWith('R')
            const itemName = table.columns[index].toLowerCase() === 'price' ? `${row[0]} · ${table.caption}` : `${row[0]} · ${table.columns[index]}`
            return <td key={`${row[0]}-${index}`}><span>{cell}</span>{isPrice && <button className="price-add-button" type="button" aria-label={`Add ${itemName} to cart`} onClick={() => addItem({ id: `menu-${table.caption}-${row[0]}-${table.columns[index]}`, name: itemName, price: parseRand(cell), image: rowImage, imageAlt: `A photograph from Tee’s Warm Delights bakery collection` })}>Add to cart</button>}</td>
          })}</tr>
        })}</tbody>
      </table>
    </div>
  )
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
  const destinations = [...navItems, { label: 'Get in touch', href: '/contact' }]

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
            {[...navItems, { label: 'Get in touch', href: '/contact' }].map((item) => (
              <Link href={item.href} key={item.href}>{item.label}</Link>
            ))}
          </nav>
        </div>
      </footer>
    </main>
  )
}

const bakingClassesMessage = "Hello Tee's Warm Delights! I am interested in joining your baking classes. Please let me know how I can join and get more information."
const bakingClassesWhatsAppUrl = `${whatsappUrl}?text=${encodeURIComponent(bakingClassesMessage)}`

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
      <Welcome />
      <HomeDestinations />
      <BakingClassesInvite />
    </main>
  )
}
