
import { FiGithub, FiLinkedin } from 'react-icons/fi';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            ANISH<span>.</span>
          </a>
          <p>Computer Science Educator | Technical Trainer</p>
        </div>

        <div className="footer-socials">
          <a
            href="https://linkedin.com/in/anish-kumar-237282388"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Anish Kumar on LinkedIn"
          >
            <FiLinkedin aria-hidden="true" />
          </a>

          <a
            href="https://github.com/anishkumarcs"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Anish Kumar on GitHub"
          >
            <FiGithub aria-hidden="true" />
          </a>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Anish Kumar. All rights reserved.</p>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
