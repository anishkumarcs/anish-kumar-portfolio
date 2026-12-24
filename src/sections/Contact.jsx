
import { FiMail, FiLinkedin, FiGithub, FiExternalLink } from 'react-icons/fi';

function Contact() {
  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="section-heading">
          <p className="section-eyebrow">GET IN TOUCH</p>
          <h2>Let's Connect</h2>
          <p>
            Have a question, an opportunity, or an idea to discuss?
            You can reach me through the following channels.
          </p>
        </div>

        <div className="contact-content">
          <a
            href="mailto:bkanish1@gmail.com"
            className="contact-card"
          >
            <FiMail aria-hidden="true" />
            <div>
              <h3>Email</h3>
              <p>bkanish1@gmail.com</p>
            </div>
          </a>

          <a
            href="https://linkedin.com/in/anish-kumar-237282388"
            className="contact-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiLinkedin aria-hidden="true" />
            <div>
              <h3>LinkedIn</h3>
              <p>Connect professionally</p>
            </div>
            <FiExternalLink className="contact-external" aria-hidden="true" />
          </a>

          <a
            href="https://github.com/anishkumarcs"
            className="contact-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiGithub aria-hidden="true" />
            <div>
              <h3>GitHub</h3>
              <p>Explore my repositories</p>
            </div>
            <FiExternalLink className="contact-external" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
