import { memo } from 'react'

// Reusable gallery tile. Uses <span> inside <button> to keep the HTML valid.
const GalleryCard = ({ id, title, src, alt, category, onOpen }) => (
  <button
    type="button"
    className="gallery-card"
    onClick={() => onOpen(id)}
    aria-label={`Open photo: ${title}`}
  >
    <img src={src} alt={alt} loading="lazy" width="800" height="600" />

    <span className="gallery-overlay">
      <span>{title}</span>
      <span className="gallery-number">{category}</span>
    </span>
  </button>
)

export default memo(GalleryCard)
