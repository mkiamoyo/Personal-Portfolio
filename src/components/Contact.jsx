import ContactForm from './ContactForm'

function Contact() {
  return (
    <section id="contact">
      <p className="section-label">GET IN TOUCH</p>
      <h2 className="section-title">
        Let's <span className="gold-text">Connect.</span>
      </h2>
      <p className="hero-description">
        Have a project idea or just want to say hello?
        I'd love to hear from you.
      </p>
      <ContactForm />
    </section>
  )
}

export default Contact