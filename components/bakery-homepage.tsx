'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react'

const whatsappUrl = 'https://wa.me/27678106965'

const showcases = [
  {
    title: 'Assorted biscuits',
    eyebrow: 'A LITTLE SOMETHING SWEET',
    image: '/images/biscuits.png',
    alt: 'Homemade biscuits including jam biscuits, shortbread and coconut oat crunchies',
    color: '#f5e6e2',
  },
  {
    title: 'Muffins & queen cakes',
    eyebrow: 'FRESH FROM THE OVEN',
    image: '/images/muffins.png',
    alt: 'Freshly baked muffins and delicate queen cakes',
    color: '#f8f1e8',
  },
  {
    title: 'Freshly baked scones',
    eyebrow: 'A MOMENT TO SLOW DOWN',
    image: '/images/scones.png',
    alt: 'Golden homemade scones served with jam and cream',
    color: '#f0e3df',
  },
  {
    title: 'Baking experiences',
    eyebrow: 'LEARN, MAKE, TAKE HOME',
    image: '/images/baking-studio.png',
    alt: 'Hands rolling biscuit dough in a welcoming baking studio',
    color: '#f6eee3',
  },
  {
    title: 'Baking recipe eBooks',
    eyebrow: 'A LITTLE INSPIRATION',
    image: '/images/recipe-collection.png',
    alt: 'A linen recipe journal beside freshly baked treats',
    color: '#f4e7e8',
  },
]

const treats = [
  { title: 'Assorted biscuits', note: 'A box full of little favourites', image: '/images/biscuits.png', alt: 'Assorted homemade biscuits on a ceramic plate' },
  { title: 'Muffins', note: 'Golden tops, tender middles', image: '/images/muffins.png', alt: 'Freshly baked golden muffins' },
  { title: 'Queen cakes', note: 'Small cakes, lovely moments', image: '/images/muffins.png', alt: 'Delicate queen cakes with soft icing' },
  { title: 'Scones', note: 'Plain, flavoured and made with care', image: '/images/scones.png', alt: 'Homemade scones with jam and cream' },
  { title: 'Snowballs', note: 'A soft, coconut-dusted delight', image: '/images/snowballs.png', alt: 'Coconut-covered snowball cakes' },
  { title: 'Homemade treats', note: 'Something lovely for the table', image: '/images/welcome-bakery.png', alt: 'A welcoming bakery counter with freshly baked treats' },
]

const navItems = [
  { label: 'Our delights', href: '#delights' },
  { label: 'Baking classes', href: '#classes' },
  { label: 'Recipe eBooks', href: '#recipes' },
  { label: 'Our story', href: '#about' },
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

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Tee's Warm Delights home">
        <span className="wordmark-script">tee&apos;s</span>
        <span className="wordmark-sub">WARM DELIGHTS</span>
      </a>
      <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
        ))}
        <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
          Get in touch <ArrowUpRight size={14} strokeWidth={1.6} />
        </a>
      </nav>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
    </header>
  )
}

function RotatingShowcase({ activeIndex }: { activeIndex: number }) {
  return (
    <div className="showcase-stage" aria-label="Rotating showcase of bakery treats, classes, and recipes">
      <div className="turntable-shadow" aria-hidden="true" />
      <div className="turntable" aria-hidden="true">
        <span className="turntable-inlay" />
      </div>
      {showcases.map((item, index) => {
        const slot = (index - activeIndex + showcases.length) % showcases.length
        return (
          <div
            className={`showcase-card slot-${slot}${slot === 0 ? ' is-featured' : ''}`}
            key={item.title}
            aria-hidden={slot !== 0}
            style={{ '--card-tint': item.color } as React.CSSProperties}
          >
            <div className="showcase-photo">
              <Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 48vw, 330px" priority={index === 0} />
            </div>
            <span className="card-number">0{index + 1}</span>
          </div>
        )
      })}
      <span className="stage-caption">FRESHLY MADE · ALWAYS WITH LOVE</span>
    </div>
  )
}

function Hero() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = showcases[activeIndex]

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current - 1 + showcases.length) % showcases.length)
    }, 1900)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <section className="hero" id="home" style={{ '--hero-tone': active.color } as React.CSSProperties}>
      <div className="hero-grain" aria-hidden="true" />
      <Header />
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span /> BAKED WITH LOVE</p>
          <h1><span>TEE&apos;S WARM</span><span className="hero-title-second">DELIGHTS<span className="title-period">.</span></span></h1>
          <p className="hero-tagline">Where every bite is made with love.</p>
          <div className="active-category" aria-live="polite" aria-atomic="true">
            <span className="category-rule" />
            <div key={active.title} className="category-copy">
              <span>{active.eyebrow}</span>
              <strong>{active.title}</strong>
            </div>
          </div>
          <a className="button button-dark hero-button" href="#delights">
            Explore our delights <ArrowRight size={16} strokeWidth={1.5} />
          </a>
          <a className="scroll-cue" href="#welcome"><span>SCROLL TO DISCOVER</span><ArrowDown size={13} strokeWidth={1.5} /></a>
        </div>
        <RotatingShowcase activeIndex={activeIndex} />
        <div className="hero-stamp" aria-hidden="true"><span>SMALL BATCH</span><i>✳</i><span>MADE WITH LOVE</span></div>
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
            <Image src="/images/welcome-bakery.png" alt="Freshly baked biscuits and a cup of coffee on a sunlit bakery counter" fill sizes="(max-width: 760px) 90vw, 46vw" />
          </div>
          <div className="photo-note"><span>MADE IN SMALL BATCHES</span><span className="note-flower">✳</span></div>
          <div className="photo-number">01 <span>/ A WARM WELCOME</span></div>
        </Reveal>
        <Reveal className="welcome-copy">
          <p className="eyebrow"><span /> A WARM WELCOME</p>
          <h2>A Little Taste of <em>Homemade</em> Happiness.</h2>
          <p className="body-copy">Discover freshly prepared treats, delicious flavours and memorable baking experiences. At Tee&apos;s Warm Delights, every creation is made with passion and love.</p>
          <p className="body-copy body-copy-small">From the first stir to the last little crumb, we believe the best things are made to be shared.</p>
          <a className="text-link" href="#about">A little about us <ArrowUpRight size={15} strokeWidth={1.5} /></a>
        </Reveal>
      </div>
    </section>
  )
}

function Delights() {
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
          {treats.map((treat, index) => (
            <Reveal className={`treat-item treat-item-${index + 1}`} key={treat.title}>
              <a className="treat-card" href="#contact" aria-label={`Enquire about ${treat.title}`}>
                <div className="treat-image">
                  <Image src={treat.image} alt={treat.alt} fill sizes="(max-width: 600px) 46vw, (max-width: 1000px) 30vw, 22vw" />
                  <span className="treat-arrow"><ArrowUpRight size={17} strokeWidth={1.5} /></span>
                </div>
                <div className="treat-details"><span className="treat-index">0{index + 1}</span><div><h3>{treat.title}</h3><p>{treat.note}</p></div></div>
              </a>
            </Reveal>
          ))}
        </div>
        <div className="delight-footer"><span>GOOD THINGS TAKE A LITTLE LOVE.</span><a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">Ask about today&apos;s treats <ArrowUpRight size={15} strokeWidth={1.5} /></a></div>
      </div>
    </section>
  )
}

function Classes() {
  return (
    <section className="classes section-pad" id="classes">
      <div className="class-grid page-width">
        <Reveal className="class-copy">
          <p className="eyebrow eyebrow-light"><span /> COME BAKE WITH US</p>
          <p className="class-index">02 / BAKING EXPERIENCES</p>
          <h2>Turn Your Love for Baking Into <em>Something Special.</em></h2>
          <p className="class-description">Get hands-on in the kitchen, learn new recipes and techniques, and enjoy the lovely feeling of taking home something you made yourself.</p>
          <a className="button button-cream" href={`${whatsappUrl}?text=${encodeURIComponent('Hello Tee\'s Warm Delights, I\'d love to enquire about baking classes.')}`} target="_blank" rel="noreferrer">
            Enquire about classes <ArrowUpRight size={16} strokeWidth={1.5} />
          </a>
          <p className="class-footnote">Get in touch for current class details and arrangements.</p>
        </Reveal>
        <Reveal className="class-image-wrap">
          <div className="class-image"><Image src="/images/baking-studio.png" alt="Hands-on baking experience with biscuit dough prepared on a marble counter" fill sizes="(max-width: 760px) 90vw, 43vw" /></div>
          <div className="class-image-caption"><span>LEARN SOMETHING LOVELY</span><span>SPRINGS, SOUTH AFRICA</span></div>
          <div className="class-roundel" aria-hidden="true"><span>ROLL · MIX · BAKE</span><i>✳</i><span>TAKE HOME JOY</span></div>
        </Reveal>
      </div>
    </section>
  )
}

function Recipes() {
  return (
    <section className="recipes section-pad" id="recipes">
      <div className="recipes-grid page-width">
        <Reveal className="recipe-copy">
          <p className="eyebrow"><span /> FROM OUR KITCHEN TO YOURS</p>
          <h2>Your Baking Journey <em>Starts Here.</em></h2>
          <p className="body-copy">Explore a collection of baking recipes, discover new flavours and bring the joy of homemade baking into your own kitchen.</p>
          <a className="button button-dark" href={`${whatsappUrl}?text=${encodeURIComponent('Hello Tee\'s Warm Delights, I\'d love to explore your baking recipe eBooks.')}`} target="_blank" rel="noreferrer">
            Explore recipe collections <ArrowUpRight size={16} strokeWidth={1.5} />
          </a>
          <span className="recipe-footnote">A little inspiration, whenever you need it.</span>
        </Reveal>
        <Reveal className="recipe-art-wrap">
          <div className="recipe-art-halo" />
          <div className="recipe-art-photo"><Image src="/images/recipe-collection.png" alt="A linen-bound recipe journal and home-baked treats" fill sizes="(max-width: 760px) 82vw, 42vw" /></div>
          <div className="recipe-book" aria-label="A recipe collection from Tee's Warm Delights">
            <div className="book-edge" />
            <div className="book-cover">
              <span className="book-brand">TEE&apos;S WARM DELIGHTS</span>
              <span className="book-flower">✳</span>
              <span className="book-title">The joy of<br /><em>homemade</em></span>
              <span className="book-subtitle">RECIPES FROM OUR KITCHEN</span>
              <span className="book-rule" />
            </div>
          </div>
          <span className="recipe-side-note">KEEP A LITTLE JOY ON YOUR SHELF</span>
        </Reveal>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about section-pad" id="about">
      <Reveal className="about-inner page-width">
        <p className="eyebrow"><span /> A LITTLE ABOUT US</p>
        <h2>Good food. Warm company.<br /><em>A little bit of magic.</em></h2>
        <p className="about-copy">Tee&apos;s Warm Delights is a bakery, coffee shop and baking studio built around the simple joy of making something delicious. We&apos;re here for the shared treats, the new skills and the small moments that stay with you.</p>
        <div className="about-signoff"><span className="signoff-flower">✳</span><span>Come as you are. Leave with something lovely.</span></div>
      </Reveal>
      <span className="about-decoration about-decoration-left" aria-hidden="true">T</span>
      <span className="about-decoration about-decoration-right" aria-hidden="true">W</span>
    </section>
  )
}

function Contact() {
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
          <p className="collection-note">Collection and delivery arrangements are made separately. Please get in touch to discuss what works for you.</p>
        </Reveal>
      </div>
      <div className="contact-footer page-width"><span>TEE&apos;S WARM DELIGHTS</span><span>MADE WITH CARE IN SPRINGS, SOUTH AFRICA</span></div>
    </section>
  )
}

export default function BakeryHomepage() {
  return (
    <main className="bakery-site">
      <Hero />
      <Welcome />
      <Delights />
      <Classes />
      <Recipes />
      <About />
      <Contact />
    </main>
  )
}
