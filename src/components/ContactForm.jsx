import { useState } from 'react'

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Thank you, ${formData.name}! Form submitted.`)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Your Name"
        value={formData.name}
        onChange={(e) => setFormData({...formData, name: e.target.value})}
        required
      />

      <input
        type="email"
        placeholder="Your Email"
        value={formData.email}
        onChange={(e) => setFormData({...formData, email: e.target.value})}
        required
      />

      <textarea
        placeholder="Your Message"
        rows="5"
        value={formData.message}
        onChange={(e) => setFormData({...formData, message: e.target.value})}
        required
      />

      <button type="submit" className="btn-primary">
        Send Message ↗
      </button>
    </form>
  )
}

export default ContactForm