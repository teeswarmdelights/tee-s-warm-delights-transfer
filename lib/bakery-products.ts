export type ProductKind = 'biscuits' | 'muffins' | 'queen-cakes' | 'scones' | 'snowballs' | 'hot-cross-buns' | 'treats'

export type DelightSection = {
  eyebrow: string
  heading: string
  body: string
}

export type BakeryProduct = {
  slug: string
  kind: ProductKind
  title: string
  note: string
  image: string
  position: string
  scale: number
  alt: string
  description: string
  varieties: string
  sections: [DelightSection, DelightSection, DelightSection, DelightSection]
}

import { galleryPhotos } from '@/lib/product-gallery'

const originalBakeryProducts: BakeryProduct[] = [
  {
    slug: 'assorted-biscuits',
    kind: 'biscuits',
    title: 'Assorted biscuits',
    note: 'A box full of little favourites',
    image: '/images/biscuits.webp',
    position: '50% 53%',
    scale: 1.08,
    alt: 'A selection of Tee’s homemade biscuits',
    description: 'A cheerful mix of biscuit favourites, made for sharing over a cup of tea or slipping into the centre of the table.',
    varieties: 'Jam tarts, milky shortbread, ginger biscuits, coconut oat crunchies, chocolate coconut creams and melting moments.',
    sections: [
      { eyebrow: 'THE GOOD THINGS', heading: 'Assorted biscuits', body: 'A box full of little favourites, with a mix of textures and flavours to make every handful a happy surprise.' },
      { eyebrow: 'MADE TO SHARE', heading: 'A little something for everyone', body: 'From a crisp bite to a soft, buttery crumb, this assortment brings the best-loved biscuit tin classics together.' },
      { eyebrow: 'FIND YOUR FAVOURITE', heading: 'A mix worth lingering over', body: 'From the ginger warmth of a biscuit to a buttery crumb or a sweet jam centre, there is always another favourite to reach for.' },
      { eyebrow: 'MAKE IT A TREAT', heading: 'Good things, made with love.', body: 'Choose a box size from the menu and message Tee to ask about flavours, availability and collection.' },
    ],
  },
  {
    slug: 'muffins',
    kind: 'muffins',
    title: 'Muffins',
    note: 'Golden tops, tender middles',
    image: '/images/muffins.webp',
    position: '61% 55%',
    scale: 1.08,
    alt: 'Freshly baked muffins from Tee’s Warm Delights',
    description: 'A freshly baked favourite with a golden top and a tender middle, lovely with a warm drink or as a little afternoon pick-me-up.',
    varieties: 'Chocolate, lemon blueberry, red velvet and vanilla.',
    sections: [
      { eyebrow: 'FRESH FROM THE OVEN', heading: 'Muffins', body: 'Golden on top and soft in the middle, these little bakes bring a warm, homemade touch to any moment.' },
      { eyebrow: 'BAKED WITH CARE', heading: 'A tender little crumb', body: 'Each muffin is made to feel just right: a comforting bake to enjoy slowly, share with a friend or save for later.' },
      { eyebrow: 'PICK A FLAVOUR', heading: 'A little choice goes a long way', body: 'Pick the flavour that feels right today, from a classic chocolate bake to something bright and fruity.' },
      { eyebrow: 'READY WHEN YOU ARE', heading: 'Make your day a little sweeter.', body: 'Send Tee a message to ask about your favourite flavour and arrange an order.' },
    ],
  },
  {
    slug: 'queen-cakes',
    kind: 'queen-cakes',
    title: 'Queen cakes',
    note: 'Small cakes, lovely moments',
    image: '/images/muffins.webp',
    position: '38% 55%',
    scale: 1.12,
    alt: 'Freshly baked queen cakes from Tee’s Warm Delights',
    description: 'Small, tender cakes made for tea-time, celebrations and all the lovely in-between moments.',
    varieties: 'Available in the box sizes listed on the menu. Message Tee to confirm current availability.',
    sections: [
      { eyebrow: 'SMALL CAKES, LOVELY MOMENTS', heading: 'Queen cakes', body: 'A familiar little bake with a soft crumb and a generous helping of homemade warmth.' },
      { eyebrow: 'A TEA-TIME FAVOURITE', heading: 'Just the right size', body: 'Easy to share and lovely to serve, queen cakes make an everyday tea break feel a little more special.' },
      { eyebrow: 'MADE FOR YOUR TABLE', heading: 'Bring a little joy along', body: 'Tuck a box beside tea, or bring a few along to turn an ordinary visit into a little occasion.' },
      { eyebrow: 'ASK TEE', heading: 'Something lovely is baking.', body: 'Check the menu for box sizes and pricing, then message Tee to confirm availability.' },
    ],
  },
  {
    slug: 'scones',
    kind: 'scones',
    title: 'Scones',
    note: 'Plain, flavoured and made with care',
    image: '/images/scones.webp',
    position: '51% 54%',
    scale: 1.08,
    alt: 'Freshly baked scones from Tee’s Warm Delights',
    description: 'A golden, tender bake for slow mornings, shared tea and a generous spoonful of your favourite topping.',
    varieties: 'Coconut, apple cinnamon, lemon blueberry, lemon poppyseed, vanilla custard, orange cinnamon and plain.',
    sections: [
      { eyebrow: 'A MOMENT TO SLOW DOWN', heading: 'Scones', body: 'A golden outside, a tender centre and a little time to enjoy the moment. These are made for the table.' },
      { eyebrow: 'PLAIN OR FLAVOURED', heading: 'A familiar favourite', body: 'Keep it classic or choose a flavour that feels a little different. Each one is baked with care.' },
      { eyebrow: 'CHOOSE YOUR CRAVING', heading: 'There’s a flavour for that', body: 'Warm, familiar and lovely with a favourite topping—choose one flavour or build a mixed box.' },
      { eyebrow: 'MAKE IT A TEA DATE', heading: 'Let’s put the kettle on.', body: 'See the menu for assorted and individual flavours, then message Tee to ask about an order.' },
    ],
  },
  {
    slug: 'snowballs',
    kind: 'snowballs',
    title: 'Snowballs',
    note: 'A soft, coconut-dusted delight',
    image: '/images/snowballs.webp',
    position: '65% 56%',
    scale: 1.08,
    alt: 'Homemade snowballs from Tee’s Warm Delights',
    description: 'Soft snowballs with cream and a delicate coconut finish, made for a sweet little pause in the day.',
    varieties: 'Snowballs with cream. Check the menu for box sizes and current pricing.',
    sections: [
      { eyebrow: 'A LITTLE SOMETHING SWEET', heading: 'Snowballs', body: 'Soft, sweet and dusted with coconut, these are the kind of treats that disappear from the plate first.' },
      { eyebrow: 'A SOFT CENTRE', heading: 'A bite of comfort', body: 'A gentle coconut finish and a creamy centre make every little snowball feel like a homemade hug.' },
      { eyebrow: 'MADE TO SHARE', heading: 'Keep a few for later', body: 'Choose a box for a gathering, a sweet gift or a small something to enjoy with a hot drink.' },
      { eyebrow: 'ASK ABOUT A BOX', heading: 'A little joy, dusted in coconut.', body: 'Message Tee to check availability and arrange the right box size for your table.' },
    ],
  },
  {
    slug: 'homemade-treats',
    kind: 'treats',
    title: 'Homemade treats',
    note: 'Something lovely for the table',
    image: '/images/biscuits.webp',
    position: '53% 53%',
    scale: 1.12,
    alt: 'A collection of homemade treats from Tee’s Warm Delights',
    description: 'A little collection of homemade favourites for sharing, gifting or making an ordinary day feel special.',
    varieties: 'Ask Tee what’s fresh and available when you place your enquiry.',
    sections: [
      { eyebrow: 'SOMETHING FOR THE TABLE', heading: 'Homemade treats', body: 'A changing collection of small-batch favourites, prepared with care and ready to make a gathering feel warmer.' },
      { eyebrow: 'MADE FOR SHARING', heading: 'A little of this, a little of that', body: 'Bring a mixed selection to a visit, a celebration or a simple afternoon with good company.' },
      { eyebrow: 'FRESH FROM TEE’S KITCHEN', heading: 'Ask what’s available', body: 'The selection changes as the kitchen creates, so every order starts with a quick conversation.' },
      { eyebrow: 'MAKE IT A MOMENT', heading: 'Good food. Warm company.', body: 'Tell Tee what you’re celebrating and ask about a homemade selection for your table.' },
    ],
  },
]

function productFromPhoto(
  sourceSlug: string,
  product: { slug: string; title: string; note: string; photoIndex: number; description: string; varieties: string; kind?: ProductKind },
): BakeryProduct {
  const original = originalBakeryProducts.find((item) => item.slug === sourceSlug)
  if (!original) throw new Error(`Missing product template: ${sourceSlug}`)
  const photo = galleryPhotos[product.photoIndex]
  const sectionCopy: [DelightSection, DelightSection, DelightSection, DelightSection] = [
    { eyebrow: 'FRESH FROM TEE’S KITCHEN', heading: product.title, body: product.description },
    { eyebrow: 'MADE WITH CARE', heading: 'A homemade favourite', body: `Made in small batches and photographed fresh from Tee’s kitchen, ${product.title.toLowerCase()} are ready to share.` },
    { eyebrow: 'A LITTLE MORE TO LOVE', heading: 'Find your favourite', body: product.varieties },
    { eyebrow: 'MAKE IT A TREAT', heading: 'Good things, made with love.', body: 'Check the menu for sizes and prices, then message Tee to ask about availability and collection.' },
  ] as const

  return {
    ...original,
    slug: product.slug,
    kind: product.kind ?? original.kind,
    title: product.title,
    note: product.note,
    image: photo.src,
    position: '50% 50%',
    scale: 1,
    alt: photo.alt,
    description: product.description,
    varieties: product.varieties,
    sections: sectionCopy,
  }
}

export const bakeryProducts: BakeryProduct[] = [
  productFromPhoto('assorted-biscuits', {
    slug: 'assorted-biscuits', title: 'Assorted biscuits', note: 'A box full of little favourites', photoIndex: 0,
    description: 'A colourful mix of cream-filled biscuit favourites, made for sharing over a cup of tea or bringing to the centre of the table.',
    varieties: 'The supplied photographs show golden, chocolate and red velvet biscuit assortments.',
  }),
  productFromPhoto('scones', {
    slug: 'scones', title: 'Freshly baked scones', note: 'Golden, tender and made to share', photoIndex: 15,
    description: 'Golden scones piled on a serving tray, ready for a slow morning, a shared tea or a generous favourite topping.',
    varieties: 'Plain and flavoured scones are listed on the menu; ask Tee about current availability.',
  }),
  productFromPhoto('assorted-biscuits', {
    slug: 'chocolate-biscuits', title: 'Chocolate biscuits', note: 'Rich cocoa, made for sharing', photoIndex: 11,
    description: 'A plate of rich chocolate biscuits with a delicate snowflake pattern, photographed fresh from Tee’s kitchen.',
    varieties: 'Chocolate biscuit varieties shown in the supplied product photographs.',
  }),
  productFromPhoto('assorted-biscuits', {
    slug: 'shortbread-biscuits', title: 'Shortbread biscuits', note: 'Golden, buttery little squares', photoIndex: 13,
    description: 'Golden square shortbread biscuits with a tender crumb, tucked together in a ceramic dish.',
    varieties: 'Milky shortbread and other biscuit favourites are listed on the menu.',
  }),
  productFromPhoto('assorted-biscuits', {
    slug: 'oat-crunchies', title: 'Oat crunchies', note: 'A golden, crumbly favourite', photoIndex: 10,
    description: 'Golden oat crunchies served on a plate, with a home-baked texture and a little something sweet in every bite.',
    varieties: 'Coconut oat crunchies are listed on the menu.',
  }),
  productFromPhoto('assorted-biscuits', {
    slug: 'ginger-biscuits', title: 'Ginger biscuits', note: 'Warm spice and a crisp bite', photoIndex: 18,
    description: 'Crackled ginger biscuits photographed fresh from Tee’s kitchen, with a golden finish and a cosy spice note.',
    varieties: 'Ginger biscuits are listed on the menu.',
  }),
  productFromPhoto('assorted-biscuits', {
    slug: 'cookie-selection', title: 'Cookie selection', note: 'A colourful cookie box', photoIndex: 19,
    description: 'A playful selection of decorated cookies in chocolate, red velvet and golden sprinkle flavours.',
    varieties: 'Ask Tee which cookie flavours are available for your order.',
  }),
  productFromPhoto('assorted-biscuits', {
    slug: 'chocolate-chip-cookies', title: 'Chocolate chip cookies', note: 'A soft-centred chocolate favourite', photoIndex: 21,
    description: 'A generous golden cookie with chocolate chips, photographed on a simple white setting.',
    varieties: 'Ask Tee about current availability.',
  }),
  productFromPhoto('assorted-biscuits', {
    slug: 'red-velvet-cookies', title: 'Red velvet cookies', note: 'Rich red velvet with white chocolate', photoIndex: 24,
    description: 'A close-up of Tee’s red velvet cookie with pieces of white chocolate throughout.',
    varieties: 'Ask Tee about current availability.',
  }),
  productFromPhoto('scones', {
    slug: 'assorted-scones', title: 'Assorted berry scones', note: 'Golden scones with berry centres', photoIndex: 16,
    description: 'A fresh green bowl filled with golden berry scones, ready for a tea table or a sharing platter.',
    varieties: 'Berry scones are shown in the supplied photos; ask Tee about the current selection.',
  }),
  productFromPhoto('snowballs', {
    slug: 'pink-snowballs', title: 'Pink coconut snowballs', note: 'Soft, coconut-dusted and sweet', photoIndex: 28,
    description: 'Soft pink snowballs rolled in coconut and photographed cooling on a wire rack.',
    varieties: 'Snowballs with cream are listed on the menu; ask Tee about the pink variety.',
  }),
  productFromPhoto('scones', {
    slug: 'hot-cross-buns', title: 'Hot cross buns', note: 'Golden buns with iced crosses', photoIndex: 29,
    description: 'A tray of golden hot cross buns, freshly baked and finished with their familiar iced crosses.',
    varieties: 'Ask Tee about seasonal availability.',
    kind: 'hot-cross-buns',
  }),
]

export function getBakeryProduct(slug: string) {
  return bakeryProducts.find((product) => product.slug === slug)
}
