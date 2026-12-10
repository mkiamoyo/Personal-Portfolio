import { Link } from 'react-router-dom'

// Scoped styles via CSS Modules
import styles from '../styles/Header.module.css'

const PageHeader = ({ eyebrow, title, highlight, description, current }) => (
  <header className={styles.header}>
    <nav className={styles.crumbs} aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{current}</span>
    </nav>

    <p className={styles.eyebrow}>{eyebrow}</p>

    <h1 className={styles.title}>
      {title} <span className={styles.highlight}>{highlight}</span>
    </h1>

    {description && <p className={styles.description}>{description}</p>}
  </header>
)

export default PageHeader
