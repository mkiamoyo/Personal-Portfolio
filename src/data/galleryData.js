const photo = (file) => `${import.meta.env.BASE_URL}gallery/${file}`

const galleryImages = [
  { id: 1, title: 'MKI', category: 'Self', src: photo('self.jpg'), alt: 'Photo of Krisha', caption: '= )' },
  { id: 2, title: 'MKI', category: 'Self', src: photo('self1.jpg'), alt: 'Photo of Krisha',  caption: '= )' },
  { id: 3, title: 'MKI', category: 'Self', src: photo('self2.jpg'), alt: 'Photo of Krisha',  caption: '= )' },
  { id: 4, title: 'MKI', category: 'Self', src: photo('self3.jpg'), alt: 'Photo of Krisha', caption: '= )' },
  { id: 5, title: 'MKI', category: 'Self', src: photo('self4.jpg'), alt: 'Photo of Krisha', caption: '= )' },
  { id: 6, title: 'MKI', category: 'Self', src: photo('self5.jpg'), alt: 'Photo of Krisha', caption: '= )' },
  { id: 7, title: 'Moon', category: 'Places', src: photo('Moon.jpg'), alt: 'The moon in the night sky', caption: 'The moon on a clear night.' },
  { id: 8, title: 'Sunset', category: 'Places', src: photo('Sunset.jpg'), alt: 'A sunset sky', caption: 'A sunset worth stopping for.' },
  { id: 9, title: 'Bridge', category: 'Places', src: photo('bridge.jpg'), alt: 'A bridge', caption: 'A bridge on one of my trips.' },
  { id: 10, title: 'City Lights', category: 'Places', src: photo('CityLights.jpg'), alt: 'City lights at night', caption: 'The city after dark.' },
  { id: 11, title: 'City Lights', category: 'Places', src: photo('CityLights(2).jpg'), alt: 'City lights at night', caption: 'The city after dark.' },
  { id: 12, title: 'City Lights', category: 'Places', src: photo('CityLights(3).jpg'), alt: 'City lights at night', caption: 'The city after dark.' }
]

export const galleryCategories = ['All', ...new Set(galleryImages.map((item) => item.category))]

export default galleryImages