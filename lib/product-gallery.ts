export type GalleryPhoto = {
  src: string
  alt: string
  category: 'assorted biscuits' | 'scones' | 'chocolate biscuits' | 'shortbread' | 'oat biscuits' | 'personal'
}

export const galleryPhotos: GalleryPhoto[] = [
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FB_IMG_1796373311562-G16ye1Hz4Ze7N0TgH6NkUshWOrhlMV.jpg', alt: 'A box of assorted cream-filled biscuits in golden, chocolate and red velvet colours', category: 'assorted biscuits' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FB_IMG_1796373314130-PtuRMplgTKrv7yoXlNlMeSyMzaT9rT.jpg', alt: 'Freshly baked golden biscuits arranged in a black tray', category: 'assorted biscuits' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FB_IMG_1796373316080-WdMmsO0pW37IS6RFCmEbEEKsEyfQzI.jpg', alt: 'A green tin filled with a colourful assortment of homemade biscuits', category: 'assorted biscuits' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FB_IMG_1796373317941-h3sZ473qUgmfNXgQeQcEISWJs7HLsp.jpg', alt: 'Golden baked scones piled on a dark serving tray', category: 'scones' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FB_IMG_1796373319957-V3EQRKCZ86FJRPDokkWzeq2GnuNq7Y.jpg', alt: 'A green bucket filled with freshly baked scones', category: 'scones' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FB_IMG_1796373321984-kiZBNH85IqHuZiIGUAIhx9Wjq1C9mx.jpg', alt: 'An assorted biscuit box with decorated biscuits and chocolate treats', category: 'assorted biscuits' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FB_IMG_1796373326164-3SLW87sFPH2xdcy58fBT5fsb8xeEVQ.jpg', alt: 'An assortment of homemade biscuits displayed in trays and on plates', category: 'assorted biscuits' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FB_IMG_1796373329797-tgSkxAklZs9IViO17eOb70oIM1YZfl.jpg', alt: 'A wide selection of biscuits and chocolate treats arranged for sharing', category: 'assorted biscuits' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FB_IMG_1796373332333-CuStABrIxao1MlEucrwyCytmsum0ok.jpg', alt: 'A clear gift box of assorted chocolate and golden biscuits', category: 'assorted biscuits' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FB_IMG_1796373332950-RhqbBCr9yrCWEQf9cyNJyEljfurQF9.jpg', alt: 'Round chocolate-coated biscuits on a wooden tray', category: 'chocolate biscuits' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FB_IMG_1796373335718-HzOdv5zM9nyjYRdCQqlnXWosXPfXmN.jpg', alt: 'Golden oat crunchies served on a white plate', category: 'oat biscuits' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FB_IMG_1796373346454-Ytnqf9e8ySD1XIhwqcnAmSF9NLxPIW.jpg', alt: 'Chocolate biscuits with a delicate snowflake pattern on a blue plate', category: 'chocolate biscuits' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FB_IMG_1796373354311-iIsOOF6ONuJdRRERMz06PphBPzq3fX.jpg', alt: 'A plate of rich chocolate biscuits with a soft filling', category: 'chocolate biscuits' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FB_IMG_1796373354237-9Z50mXA0bKwHO0W1LHK9aDOCOINsX5.jpg', alt: 'Golden square shortbread biscuits in a ceramic dish', category: 'shortbread' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FB_IMG_1796373350176-jvzOhbTHdFWhrdnty98Pribhii0J6S.jpg', alt: 'Pink patterned biscuits arranged on a white plate', category: 'assorted biscuits' },
]

export const teePortrait = {
  src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/608f42e1532631ef6893e586cbb80d8d-rfniPi6t3jiiv37aHqLL7wyI4nsQdY.webp',
  alt: 'Tee enjoying a moment outdoors in a green garden',
}

export const productImageByCategory = {
  biscuits: galleryPhotos[0].src,
  scones: galleryPhotos[3].src,
  chocolate: galleryPhotos[11].src,
  shortbread: galleryPhotos[13].src,
  oats: galleryPhotos[10].src,
}
