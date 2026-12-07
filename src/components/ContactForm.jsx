import React, {
  useState,
  useRef,
  forwardRef
} from 'react'

// Reusable input component using forwardRef
const FormInput = forwardRef(
  ({ label, ...props }, ref) => {
    return (
      <div className="form-field">
        <label>{label}</label>
        <input ref={ref} {...props} />
      </div>
    )
  }
)

FormInput.displayName = 'FormInput'

function ContactForm() {
  const nameInputRef = useRef(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: '',
    message: '',
    subscribe: false,
    contactMethod: ''
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setFormData((prevData) => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const {
      name,
      email,
      category,
      message,
      subscribe,
      contactMethod
    } = formData

    alert(`
Thank you, ${name}!

Your message has been submitted.

Email: ${email}
Subject: ${category}
Preferred Contact: ${contactMethod}
Subscribed: ${subscribe ? 'Yes' : 'No'}

Message: ${message}
    `)

    setFormData({
      name: '',
      email: '',
      category: '',
      message: '',
      subscribe: false,
      contactMethod: ''
    })

    nameInputRef.current?.focus()
  }

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
    >

      {/* TEXT INPUT */}
      <FormInput
        ref={nameInputRef}
        label="Your Name"
        type="text"
        name="name"
        placeholder="Enter your name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      {/* EMAIL INPUT */}
      <FormInput
        label="Your Email"
        type="email"
        name="email"
        placeholder="Enter your email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      {/* SELECT */}
      <div className="form-field">
        <label htmlFor="category">Subject</label>

        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select a subject</option>
          <option value="Collaboration">Collaboration</option>
          <option value="Project Inquiry">Project Inquiry</option>
          <option value="General Inquiry">General Inquiry</option>
        </select>
      </div>

      {/* RADIO BUTTONS */}
      <div className="form-field">
        <label>Preferred Contact Method</label>

        <div className="form-options">
          <label>
            <input
              type="radio"
              name="contactMethod"
              value="Email"
              checked={formData.contactMethod === 'Email'}
              onChange={handleChange}
              required
            />
            Email
          </label>

          <label>
            <input
              type="radio"
              name="contactMethod"
              value="Phone"
              checked={formData.contactMethod === 'Phone'}
              onChange={handleChange}
            />
            Phone
          </label>
        </div>
      </div>

      {/* TEXTAREA */}
      <div className="form-field">
        <label htmlFor="message">Your Message</label>

        <textarea
          id="message"
          name="message"
          placeholder="Write your message here..."
          rows="5"
          value={formData.message}
          onChange={handleChange}
          required
        />
      </div>

      {/* CHECKBOX */}
      <div className="form-field checkbox-field">
        <label>
          <input
            type="checkbox"
            name="subscribe"
            checked={formData.subscribe}
            onChange={handleChange}
          />
          I agree to be contacted regarding my inquiry.
        </label>
      </div>

      <button type="submit" className="btn-primary">
        Send Message ↗
      </button>

    </form>
  )
}

export default ContactForm