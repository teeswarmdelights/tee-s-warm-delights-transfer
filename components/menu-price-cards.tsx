'use client'

import Image from 'next/image'
import { useId, useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import { formatRand, parseRand, useCart } from '@/components/cart-provider'
import { galleryPhotos, type GalleryPhoto } from '@/lib/product-gallery'

type PriceTableData = {
  caption: string
  columns: string[]
  rows: string[][]
}

type ProductOption = {
  label: string
  displayPrice: string
  amount: number
}

type MenuProduct = {
  id: string
  name: string
  details: string
  photo: GalleryPhoto
  options: ProductOption[]
}

function productPhoto(productName: string, caption: string) {
  const label = productName.toLowerCase()
  const section = caption.toLowerCase()
  if (label.includes('snowball')) return galleryPhotos[28]
  if (label.includes('ginger')) return galleryPhotos[18]
  if (label.includes('scone') || label.includes('muffin') || label.includes('queen cake') || section.includes('scone') || section.includes('muffin') || section.includes('queen cake')) return galleryPhotos[15]
  if (label.includes('oat')) return galleryPhotos[10]
  if (label.includes('shortbread')) return galleryPhotos[13]
  if (label.includes('choc')) return galleryPhotos[20]
  if (label.includes('cookie')) return galleryPhotos[19]
  return galleryPhotos[17]
}

function getMenuProducts(table: PriceTableData): MenuProduct[] {
  const firstColumn = table.columns[0].toLowerCase()

  if (firstColumn === 'size') {
    return [{
      id: table.caption.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: table.caption,
      details: 'Choose from the package sizes shown on the 2026 price list. Please confirm availability with Tee when ordering.',
      photo: productPhoto(table.caption, table.caption),
      options: table.rows.map((row) => ({ label: row[0], displayPrice: row[1], amount: parseRand(row[1]) })),
    }]
  }

  if (firstColumn === 'box') {
    return table.rows.map((row) => {
      const [boxName, includes, price] = row
      const [name, size] = boxName.split('·').map((part) => part.trim())
      return {
        id: `${table.caption}-${boxName}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        name,
        details: includes,
        photo: productPhoto(includes, table.caption),
        options: [{ label: size ?? 'Box', displayPrice: price, amount: parseRand(price) }],
      }
    })
  }

  return table.rows.map((row) => {
    const label = row[0]
    const lowerLabel = label.toLowerCase()
    const name = table.caption.toLowerCase().includes('muffin') && !lowerLabel.includes('muffin')
      ? `${label} muffins`
      : table.caption.toLowerCase().includes('scone') && !lowerLabel.includes('scone')
        ? `${label} scones`
        : label
    const options = row.slice(1).flatMap((value, index) => value.trim().startsWith('R')
      ? [{ label: table.columns[index + 1], displayPrice: value, amount: parseRand(value) }]
      : [])

    return {
      id: `${table.caption}-${label}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name,
      details: 'Select a package size to view its listed price. Please confirm availability with Tee when ordering.',
      photo: productPhoto(label, table.caption),
      options,
    }
  })
}

function MenuProductCard({ product }: { product: MenuProduct }) {
  const { addItem } = useCart()
  const selectId = useId()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [added, setAdded] = useState(false)
  const selectedOption = product.options[selectedIndex]

  return (
    <article className="menu-product-card">
      <div className="menu-product-image">
        <Image src={product.photo.src} alt={product.photo.alt} fill unoptimized sizes="(max-width: 760px) 46vw, 260px" />
      </div>
      <div className="menu-product-content">
        <div className="menu-product-heading">
          <h3>{product.name}</h3>
          <strong aria-live="polite">{selectedOption.displayPrice}</strong>
        </div>
        {product.details && <p className="menu-product-includes">{product.details}</p>}
        <details className="menu-product-details">
          <summary>Product details</summary>
          <p>{product.details || 'Please contact Tee to confirm availability and ordering details.'}</p>
        </details>
        {product.options.length > 1 ? (
          <label className="menu-product-size" htmlFor={selectId}>
            <span>Package size</span>
            <select id={selectId} value={selectedIndex} onChange={(event) => { setSelectedIndex(Number(event.target.value)); setAdded(false) }}>
              {product.options.map((option, index) => <option value={index} key={option.label}>{option.label}</option>)}
            </select>
          </label>
        ) : (
          <p className="menu-product-size-fixed">Package size <strong>{selectedOption.label}</strong></p>
        )}
        <button className="menu-product-add" type="button" onClick={() => {
          addItem({
            id: `${product.id}-${selectedOption.label}`,
            name: `${product.name} · ${selectedOption.label}`,
            price: selectedOption.amount,
            image: product.photo.src,
            imageAlt: product.photo.alt,
          })
          setAdded(true)
        }}>
          <ShoppingBag aria-hidden="true" />
          {added ? 'Added to cart' : 'Add to cart'}
        </button>
      </div>
    </article>
  )
}

export default function MenuPriceCards({ table }: { table: PriceTableData }) {
  const products = getMenuProducts(table)
  return (
    <div className="menu-product-grid">
      {products.map((product) => <MenuProductCard key={product.id} product={product} />)}
    </div>
  )
}
