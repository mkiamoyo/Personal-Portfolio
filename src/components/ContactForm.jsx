import { useState, useRef, useId, forwardRef } from 'react'

// Reusable input with forwardRef (label is linked with useId)
const FormInput = forwardRef(({ label, id, ...props }, ref) => {
  const autoId = useId()
  const inputId = id ?? autoId

  return (
    <div className="form-field">
      <label htmlFor={inputId}>{label}</label>
      <input id={inputId} ref={ref} {...props} />
    </div>
  )
})

FormInput.displayName = 'FormInput'

const EMPTY_FORM = {
  name: '',
  email: '',
  category: '',
  rating: '',
  message: '',
  subscribe: false
}

const RATINGS = ['Excellent', 'Good', 'Needs improvement']

const ContactForm = () => {
  const nameInputRef = useRef(null)
  const nextEntryId = useRef(1)

  const [formData, setFormData] = useState(EMPTY_FORM)
  const [entries, setEntries] = useState([]) // session only - nothing is saved

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setFormData((prevData) => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const { name, email, category, rating, message, subscribe } = formData

    alert(`Thank you, ${name}!

Your message has been submitted.

Email: ${email}
Type: ${category}
Portfolio rating: ${rating}
Agreed to be contacted: ${subscribe ? 'Yes' : 'No'}

Message: ${message}`)

    setEntries((prev) => [{ id: nextEntryId.current++, ...formData }, ...prev])
    setFormData(EMPTY_FORM)
    nameInputRef.current?.focus()
  }

  return (
    <>
      <form className="contact-form" onSubmit={handleSubmit}>
        <FormInput
          ref={nameInputRef}
          label="Your Name"
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          autoComplete="name"
          required
        />

        <FormInput
          label="Your Email"
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          autoComplete="email"
          required
        />

        <div className="form-field">
          <label htmlFor="category">Message Type</label>

          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select a type</option>
            <option value="Guestbook Comment">Guestbook Comment</option>
            <option value="Survey Feedback">Survey Feedback</option>
            <option value="Collaboration">Collaboration</option>
            <option value="Project Inquiry">Project Inquiry</option>
          </select>
        </div>

        <fieldset className="form-field">
          <legend>How would you rate this portfolio?</legend>

          <div className="form-options">
            {RATINGS.map((option, index) => (
              <label key={option}>
                <input
                  type="radio"
                  name="rating"
                  value={option}
                  checked={formData.rating === option}
                  onChange={handleChange}
                  required={index === 0}
                />
                {option}
              </label>
            ))}
          </div>
        </fieldset>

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

        <div className="form-field checkbox-field">
          <label>
            <input
              type="checkbox"
              name="subscribe"
              checked={formData.subscribe}
              onChange={handleChange}
            />
            I agree to be contacted regarding my message.
          </label>
        </div>

        <button type="submit" className="btn-primary">
          Send Message ↗
        </button>
      </form>

      {entries.length > 0 && (
        <div className="guest-entries">
          <h2>Guestbook entries</h2>
          <p className="guest-note">Shown for this visit only. Nothing is saved.</p>

          <ul>
            {entries.map((entry) => (
              <li key={entry.id}>
                <strong>{entry.name}</strong>
                <span>{entry.category} · {entry.rating}</span>
                <p>{entry.message}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}

export default ContactForm
