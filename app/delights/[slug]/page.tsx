import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BakeryPageFrame } from '@/components/bakery-homepage'
import ProductStory from '@/components/product-story'
import { bakeryProducts, getBakeryProduct } from '@/lib/bakery-products'

type DelightPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return bakeryProducts.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: DelightPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = getBakeryProduct(slug)

  if (!product) return { title: "Delight not found | Tee's Warm Delights" }

  return {
    title: `${product.title} | Tee's Warm Delights`,
    description: product.description,
    openGraph: {
      title: `${product.title} | Tee's Warm Delights`,
      description: product.description,
    },
  }
}

export default async function DelightPage({ params }: DelightPageProps) {
  const { slug } = await params
  const product = getBakeryProduct(slug)

  if (!product) notFound()

  return (
    <BakeryPageFrame>
      <ProductStory product={product} />
    </BakeryPageFrame>
  )
}
