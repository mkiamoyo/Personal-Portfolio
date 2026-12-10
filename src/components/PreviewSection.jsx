import { Link } from 'react-router-dom'

import Reveal from './Reveal'

const PreviewSection = ({ id, label, title, highlight, to, linkText, children }) => (
  <section id={id}>
    <Reveal>
      <p className="section-label">{label}</p>

      <h2 className="section-title">
        {title} <span className="gold-text">{highlight}</span>
      </h2>

      {children}

      <Link to={to} className="btn-outline preview-link">
        {linkText} →
      </Link>
    </Reveal>
  </section>
)

export default PreviewSection