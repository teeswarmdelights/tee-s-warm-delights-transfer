'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { galleryPhotos } from '@/lib/product-gallery'

export default function ScenesGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const activePhoto = activeIndex === null ? null : galleryPhotos[activeIndex]

  useEffect(() => {
    if (activeIndex === null) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null)
      if (event.key === 'ArrowRight') setActiveIndex((current) => current === null ? null : (current + 1) % galleryPhotos.length)
      if (event.key === 'ArrowLeft') setActiveIndex((current) => current === null ? null : (current - 1 + galleryPhotos.length) % galleryPhotos.length)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex])

  return (
    <section className="scenes-page section-pad">
      <div className="page-width">
        <header className="scenes-heading">
          <p className="eyebrow"><span /> FROM TEE&apos;S KITCHEN</p>
          <h1>Scenes of <em>something lovely.</em></h1>
          <p>Freshly baked favourites, photographed in Tee&apos;s own kitchen and ready to share.</p>
        </header>
        <div className="scenes-grid">
          {galleryPhotos.map((photo, index) => (
            <button className="scene-photo" type="button" key={photo.src} onClick={() => setActiveIndex(index)} aria-label={`View photo ${index + 1}: ${photo.alt}`}>
              <Image src={photo.src} alt={photo.alt} fill unoptimized sizes="(max-width: 640px) 90vw, (max-width: 1000px) 45vw, 30vw" />
              <span className="scene-photo-label">{photo.category}</span>
            </button>
          ))}
        </div>
      </div>
      {activePhoto && activeIndex !== null && (
        <div className="scene-lightbox" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveIndex(null) }}>
          <section className="scene-lightbox-dialog" role="dialog" aria-modal="true" aria-label="Enlarged bakery photo">
            <button className="scene-lightbox-close" type="button" aria-label="Close photo viewer" onClick={() => setActiveIndex(null)}><X size={20} /></button>
            <button className="scene-lightbox-arrow scene-lightbox-prev" type="button" aria-label="Previous photo" onClick={() => setActiveIndex((activeIndex - 1 + galleryPhotos.length) % galleryPhotos.length)}><ArrowLeft size={20} /></button>
            <div className="scene-lightbox-image"><Image src={activePhoto.src} alt={activePhoto.alt} fill unoptimized sizes="90vw" priority /></div>
            <button className="scene-lightbox-arrow scene-lightbox-next" type="button" aria-label="Next photo" onClick={() => setActiveIndex((activeIndex + 1) % galleryPhotos.length)}><ArrowRight size={20} /></button>
            <p>{activePhoto.alt}</p>
          </section>
        </div>
      )}
    </section>
  )
}
