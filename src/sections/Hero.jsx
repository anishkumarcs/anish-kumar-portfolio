
function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="container hero-container">
        <div className="hero-content">
          <p className="hero-eyebrow">
            COMPUTER SCIENCE EDUCATOR · TECHNICAL TRAINER
          </p>

          <h1>
            Hello, I'm <span>Anish Kumar.</span>
          </h1>

          <h2>
            Building knowledge through technology and continuous learning.
          </h2>

          <p className="hero-description">
            I have 14+ years of experience in Computer Science education,
            programming instruction, and mentoring students in practical
            software development. I am also exploring modern web technologies
            and Java backend development.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              Explore My Work
            </a>

            <a href="#contact" className="btn btn-outline">
              Get in Touch
            </a>
          </div>
        </div>

        <div className="hero-side">
          <div className="hero-initials">AK</div>
          <p>Learning. Building. Teaching.</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
