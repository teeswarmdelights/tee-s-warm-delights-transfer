import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Home } from 'lucide-react'
import { catalogueCategories, getProductWhatsAppUrl } from '@/lib/catalogue-products'

export function CatalogueShop() {
  return (
    <section className="catalogue-page">
      <div className="catalogue-width">
        <header className="catalogue-intro">
          <p className="catalogue-eyebrow">TEE&apos;S WARM DELIGHTS · PRODUCT CATALOGUE</p>
          <h1>Something lovely for <em>every table.</em></h1>
          <p className="catalogue-lede">Browse biscuits, baked goods and recipe eBooks. Select a product for its details, or enquire with Tee on WhatsApp.</p>
          <div className="catalogue-intro-links">
            <Link className="catalogue-home-link" href="/"><Home aria-hidden="true" /> Return to homepage</Link>
            <span>Orders and enquiries are not confirmed until arranged with Tee.</span>
          </div>
        </header>

        <nav className="catalogue-jump" aria-label="Catalogue categories">
          {catalogueCategories.map((category) => (
            <a href={`#${category.id}`} key={category.id}>{category.heading}<ArrowRight aria-hidden="true" /></a>
          ))}
        </nav>

        {catalogueCategories.map((category, categoryIndex) => (
          <section className="catalogue-section" id={category.id} key={category.id} aria-labelledby={`${category.id}-heading`}>
            <header className="catalogue-section-heading">
              <div>
                <p className="catalogue-eyebrow">CATEGORY · 0{categoryIndex + 1}</p>
                <h2 id={`${category.id}-heading`}>{category.heading}</h2>
              </div>
              <p>{category.intro}</p>
            </header>
            <div className="catalogue-grid">
              {category.products.map((product) => (
                <article className={`catalogue-card${product.digital ? ' catalogue-card-digital' : ''}`} key={product.slug}>
                  <Link className="catalogue-card-image" href={`/catalogue/${product.slug}`} aria-label={`View details for ${product.name}`}>
                    <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 390px) 90vw, (max-width: 760px) 46vw, (max-width: 1100px) 30vw, 360px" />
                    <span className="catalogue-image-note">Representative image</span>
                    {product.digital && <span className="catalogue-format-tag">DIGITAL RECIPE</span>}
                  </Link>
                  <div className="catalogue-card-content">
                    <div className="catalogue-product-heading">
                      <h3>{product.name}</h3>
                      {product.nameNeedsConfirmation && <span className="catalogue-confirmation">Name confirmation needed</span>}
                    </div>
                    {(product.quantity || product.recipeCount) && (
                      <p className="catalogue-product-meta">
                        {product.quantity ?? `${product.recipeCount} recipes`}
                        {product.digital && <span> · Digital eBook</span>}
                      </p>
                    )}
                    {product.digital && !product.recipeCount && <p className="catalogue-product-meta">Digital recipe eBook</p>}
                    <p className="catalogue-price">{product.price}</p>
                    <div className="catalogue-card-actions">
                      <Link className="catalogue-details-action" href={`/catalogue/${product.slug}`}>View details</Link>
                      <a className="catalogue-order-action" href={getProductWhatsAppUrl(product)} target="_blank" rel="noreferrer">
                        Order via WhatsApp <ArrowUpRight aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

        <p className="catalogue-photo-note">Product-specific catalogue photographs weren’t available as separate image files, so existing bakery range photos are shown as references. They can be replaced with individual product photographs when supplied.</p>
      </div>
    </section>
  )
}
