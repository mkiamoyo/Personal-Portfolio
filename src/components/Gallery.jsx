import './Gallery.css'

function Gallery() {
  const images = [
    {
      id: 1,
      title: 'Moments',
      image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800'
    },
    {
      id: 2,
      title: 'Nature',
      image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800'
    },
    {
      id: 3,
      title: 'Architecture',
      image: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800'
    },
    {
      id: 4,
      title: 'City Lights',
      image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=800'
    },
    {
      id: 5,
      title: 'Creativity',
      image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800'
    },
    {
      id: 6,
      title: 'Travel',
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800'
    },
    {
      id: 7,
      title: 'Golden Hour',
      image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800'
    },
    {
      id: 8,
      title: 'Workspace',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800'
    },
    {
      id: 9,
      title: 'Adventure',
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800'
    },
    {
      id: 10,
      title: 'Inspiration',
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800'
    },
    {
      id: 11,
      title: 'Serenity',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800'
    },
    {
      id: 12,
      title: 'New Beginnings',
      image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800'
    }
  ]

  return (
    <section id="gallery" className="gallery-section">

      <div className="gallery-header">
        <p className="section-label">MY COLLECTION</p>

        <h2 className="section-title">
          Moments & <span className="gold-text">Memories</span>
        </h2>

        <p className="gallery-description">
          A collection of moments, places, and inspirations
          captured along the way.
        </p>
      </div>

      <div className="gallery-grid">
        {images.map((item) => (
          <div className="gallery-card" key={item.id}>
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
            />

            <div className="gallery-overlay">
              <span>{item.title}</span>
              <span className="gallery-number">
                {String(item.id).padStart(2, '0')}
              </span>
            </div>
          </div>
        ))}
      </div>

    </section>
  )
}

export default Gallery