'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import type { BakeryProduct } from '@/lib/bakery-products'
import ProductScene from '@/components/product-scene'

const whatsappUrl = 'https://wa.me/27678106965'

export default function ProductStory({ product }: { product: BakeryProduct }) {
  const storyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = storyRef.current
    if (!root) return

    const panels = root.querySelectorAll<HTMLElement>('.product-story-panel')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible')
        })
      },
      { threshold: 0.42 },
    )

    panels.forEach((panel) => observer.observe(panel))
    return () => observer.disconnect()
  }, [])

  const orderUrl = `${whatsappUrl}?text=${encodeURIComponent(`Hello Tee's Warm Delights, I would like to ask about ${product.title.toLowerCase()}.`)}`

  return (
    <div className={`product-story product-story--${product.kind}`} id="product-story" ref={storyRef}>
      <ProductScene kind={product.kind} image={product.image} storyRef={storyRef} />
      {product.sections.map((section, index) => (
        <section className={`product-story-panel product-story-panel-${index + 1}`} key={section.eyebrow}>
          <div className="product-story-glow" aria-hidden="true" />
          <div className="product-story-inner page-width">
            <div className="product-copy">
              <p className="eyebrow"><span /> {section.eyebrow}</p>
              {index === 0 ? <h1>{section.heading}</h1> : <h2>{section.heading}</h2>}
              <p className="product-story-body">{section.body}</p>
              {index === 2 && <p className="product-varieties">{product.varieties}</p>}
              {index === 3 && (
                <div className="product-story-actions">
                  <a className="button button-dark" href={orderUrl} target="_blank" rel="noreferrer">
                    Ask Tee about this <ArrowUpRight size={16} strokeWidth={1.5} />
                  </a>
                  <Link className="text-link" href="/menu-prices">
                    See menu &amp; prices <ArrowRight size={15} strokeWidth={1.5} />
                  </Link>
                </div>
              )}
              {index === 0 && (
                <Link className="product-back-link" href="/our-delights">
                  <ArrowLeft size={14} strokeWidth={1.5} /> Back to all delights
                </Link>
              )}
            </div>
            <span className="product-story-count" aria-hidden="true">0{index + 1}<i />04</span>
          </div>
        </section>
      ))}
    </div>
  )
}
