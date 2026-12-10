import { Link } from 'react-router-dom'

const Footer = () => (
  <footer className="footer">
    <p>© {new Date().getFullYear()} Mari Krisha Iana Amoyo. All Rights Reserved.</p>
    <p>
      <Link to="/credits">Resources & Credits</Link>
    </p>
  </footer>
)

export default Footer
