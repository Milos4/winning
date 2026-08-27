import './ServiceGallery.css'

const galleryImages = Object.entries(
  import.meta.glob('../assets/usluge/*.png', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
)
  .sort(([firstPath], [secondPath]) => firstPath.localeCompare(secondPath))
  .map(([, imageUrl]) => imageUrl)

function ServiceGallery({ language }) {
  const galleryLabel = language === 'sr' ? 'Galerija' : 'Gallery'
  const imageLabel =
    language === 'sr' ? 'WINNing solutions galerija' : 'WINNing solutions gallery'

  return (
    <section className="service-gallery-section">
      <div className="service-gallery" aria-label={galleryLabel}>
        <div className="service-gallery__track">
          {[0, 1].map((groupIndex) => (
            <div
              className="service-gallery__group"
              aria-hidden={groupIndex === 1 ? 'true' : undefined}
              key={groupIndex}
            >
              {galleryImages.map((imageUrl, imageIndex) => (
                <figure
                  className="service-gallery__item"
                  key={`${groupIndex}-${imageUrl}`}
                >
                  <img
                    src={imageUrl}
                    alt={groupIndex === 0 ? `${imageLabel} ${imageIndex + 1}` : ''}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServiceGallery
