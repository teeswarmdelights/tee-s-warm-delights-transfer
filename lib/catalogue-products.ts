import { productImageByCategory } from '@/lib/product-gallery'

export type CatalogueCategoryId = 'biscuits' | 'scones-baked-goods' | 'recipe-ebooks'

export type CatalogueProduct = {
  slug: string
  category: CatalogueCategoryId
  name: string
  price: string
  image: string
  imageAlt: string
  quantity?: string
  recipeCount?: number
  digital?: boolean
  nameNeedsConfirmation?: boolean
}

export type CatalogueCategory = {
  id: CatalogueCategoryId
  heading: string
  intro: string
  products: CatalogueProduct[]
}

const biscuitsImage = productImageByCategory.biscuits
const sconesImage = productImageByCategory.scones
const ebooksImage = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-12-01%20at%2017.24.13-Pr9bzR23ChSmQFvG8H1Ez35mW2yEtu.jpeg'

export const catalogueCategories: CatalogueCategory[] = [
  {
    id: 'biscuits',
    heading: 'Biscuits',
    intro: 'Biscuits and biscuit-making from Tee’s Warm Delights.',
    products: [
      {
        slug: 'ginger-and-romany-cream',
        category: 'biscuits',
        name: 'Ginger and Romany Cream',
        price: 'R750',
        image: productImageByCategory.ginger,
        imageAlt: 'Ginger biscuits from Tee’s Warm Delights',
        nameNeedsConfirmation: true,
      },
      {
        slug: '6l-assorted-biscuits',
        category: 'biscuits',
        name: '6L Assorted Biscuits',
        price: 'R650',
        image: biscuitsImage,
        imageAlt: 'A selection of assorted biscuits from Tee’s Warm Delights',
        quantity: '6L',
      },
      {
        slug: '3l-box-assorted-biscuits',
        category: 'biscuits',
        name: '3L Box, Assorted Biscuits',
        price: 'R350',
        image: biscuitsImage,
        imageAlt: 'A selection of assorted biscuits from Tee’s Warm Delights',
        quantity: '3L box',
      },
      {
        slug: 'shortbread-biscuits-eet-s',
        category: 'biscuits',
        name: 'Shortbread Biscuits (Eet-S...)',
        price: 'R300',
        image: productImageByCategory.shortbread,
        imageAlt: 'Golden square shortbread biscuits from Tee’s Warm Delights',
        nameNeedsConfirmation: true,
      },
      {
        slug: 'assorted-biscuits-masterclass',
        category: 'biscuits',
        name: 'Assorted Biscuits Masterclass',
        price: 'R550,00',
        image: biscuitsImage,
        imageAlt: 'Assorted biscuits from Tee’s Warm Delights',
      },
    ],
  },
  {
    id: 'scones-baked-goods',
    heading: 'Scones & Baked Goods',
    intro: 'Scones and queen cakes, with the listed sizes and flavour counts.',
    products: [
      {
        slug: '6l-assorted-scones-3-flavours',
        category: 'scones-baked-goods',
        name: '6L Assorted Scones (3 Flavours)',
        price: 'R550',
        image: sconesImage,
        imageAlt: 'Freshly baked scones from Tee’s Warm Delights',
        quantity: '6L · 3 flavours',
      },
      {
        slug: '20l-3-flavours-scones',
        category: 'scones-baked-goods',
        name: '20L, 3 Flavours Scones',
        price: 'R1,600',
        image: sconesImage,
        imageAlt: 'Freshly baked scones from Tee’s Warm Delights',
        quantity: '20L · 3 flavours',
      },
      {
        slug: 'lemon-blueberry-scones-3l-box',
        category: 'scones-baked-goods',
        name: 'Lemon Blueberry Scones, 3L Box',
        price: 'R300',
        image: sconesImage,
        imageAlt: 'Freshly baked scones from Tee’s Warm Delights',
        quantity: '3L box',
      },
      {
        slug: '6l-vanilla-custard-scones',
        category: 'scones-baked-goods',
        name: '6L Vanilla Custard Scones',
        price: 'R460',
        image: sconesImage,
        imageAlt: 'Golden vanilla custard scones from Tee’s Warm Delights',
        quantity: '6L box',
      },
      {
        slug: 'vanilla-custard-scones-3l',
        category: 'scones-baked-goods',
        name: 'Vanilla Custard Scones, 3L',
        price: 'R290',
        image: sconesImage,
        imageAlt: 'Freshly baked scones from Tee’s Warm Delights',
        quantity: '3L',
      },
      {
        slug: 'lemon-poppyseed-scones',
        category: 'scones-baked-goods',
        name: 'Lemon Poppyseed Scones',
        price: 'R290',
        image: sconesImage,
        imageAlt: 'Freshly baked scones from Tee’s Warm Delights',
      },
      {
        slug: 'queen-cakes-6l',
        category: 'scones-baked-goods',
        name: 'Queen Cakes 6L',
        price: 'R550',
        image: sconesImage,
        imageAlt: 'A selection of freshly baked treats from Tee’s Warm Delights',
        quantity: '6L',
      },
    ],
  },
  {
    id: 'recipe-ebooks',
    heading: 'Recipe eBooks',
    intro: 'Digital recipe products from Tee’s Warm Delights.',
    products: [
      {
        slug: 'ebooks-combo-47-recipes',
        category: 'recipe-ebooks',
        name: 'Ebooks Combo — 47 Recipes',
        price: 'R400',
        image: ebooksImage,
        imageAlt: 'A baking recipe collection from Tee’s Warm Delights',
        recipeCount: 47,
        digital: true,
      },
      {
        slug: 'tees-recipes-17-recipes',
        category: 'recipe-ebooks',
        name: "Tee's Recipes — 17 Recipes",
        price: 'R150',
        image: ebooksImage,
        imageAlt: 'A baking recipe collection from Tee’s Warm Delights',
        recipeCount: 17,
        digital: true,
      },
      {
        slug: 'scones-ebook',
        category: 'recipe-ebooks',
        name: 'Scones Ebook',
        price: 'R150',
        image: ebooksImage,
        imageAlt: 'A baking recipe collection from Tee’s Warm Delights',
        digital: true,
      },
      {
        slug: 'biscuit-ebook',
        category: 'recipe-ebooks',
        name: 'Biscuit Ebook',
        price: 'R200',
        image: ebooksImage,
        imageAlt: 'A baking recipe collection from Tee’s Warm Delights',
        digital: true,
      },
      {
        slug: 'the-baking-journal',
        category: 'recipe-ebooks',
        name: 'The Baking Journal',
        price: 'R350',
        image: ebooksImage,
        imageAlt: 'A baking recipe collection from Tee’s Warm Delights',
        digital: true,
      },
      {
        slug: 'the-baking-journal-2-61-recipes',
        category: 'recipe-ebooks',
        name: 'The Baking Journal 2 — 61 Recipes',
        price: 'R450',
        image: ebooksImage,
        imageAlt: 'A baking recipe collection from Tee’s Warm Delights',
        recipeCount: 61,
        digital: true,
      },
    ],
  },
]

export const catalogueProducts = catalogueCategories.flatMap((category) => category.products)

export function getCatalogueProduct(slug: string) {
  return catalogueProducts.find((product) => product.slug === slug)
}

export function getProductWhatsAppUrl(product: CatalogueProduct) {
  const message = `Hello Tee's Warm Delights. I would like to enquire about ordering ${product.name} at ${product.price}. Please assist me.`
  return `https://wa.me/27678106965?text=${encodeURIComponent(message)}`
}
