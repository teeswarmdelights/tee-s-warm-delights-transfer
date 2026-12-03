import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BakeryPageFrame } from '@/components/bakery-homepage'
import { CatalogueProductDetail } from '@/components/catalogue-product-detail'
import { catalogueProducts, getCatalogueProduct } from '@/lib/catalogue-products'

type CatalogueDetailPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return catalogueProducts.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: CatalogueDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = getCatalogueProduct(slug)

  if (!product) return { title: "Product not found | Tee's Warm Delights" }

  return {
    title: `${product.name} | Tee's Warm Delights`,
    description: `View ${product.name} details and price, or enquire with Tee’s Warm Delights on WhatsApp.`,
  }
}

export default async function CatalogueDetailPage({ params }: CatalogueDetailPageProps) {
  const { slug } = await params
  const product = getCatalogueProduct(slug)

  if (!product) notFound()

  return <BakeryPageFrame><CatalogueProductDetail product={product} /></BakeryPageFrame>
}
