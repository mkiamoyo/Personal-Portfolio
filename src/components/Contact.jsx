import PageHeader from './PageHeader'
import ContactForm from './ContactForm'

const Contact = () => (
  <section id="contact">
    <PageHeader
      eyebrow="GET IN TOUCH"
      title="Contact &"
      highlight="Guestbook."
      current="Contact"
      description="Leave a comment, answer the quick survey, or say hello. I'd love to hear from you."
    />
    <ContactForm />
  </section>
)

export default Contact
