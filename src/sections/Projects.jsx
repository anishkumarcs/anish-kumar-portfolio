
import { FiExternalLink, FiGlobe } from 'react-icons/fi';

const projects = [
  {
    title: 'Anish Sir Classes Web Platform',
    category: 'Educational Web Platform',
    description:
      'A responsive educational portal designed to provide learners with an accessible online platform and an interactive pathway selector for exploring learning options.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Netlify'],
    liveUrl: 'https://anish-sir-bhilai.netlify.app',
  },
];

function Projects() {
  return (
    <section id="projects" className="projects section">
      <div className="container">
        <div className="section-heading">
          <p className="section-eyebrow">SELECTED WORK</p>
          <h2>Projects</h2>
          <p>
            Practical applications and digital solutions developed through
            learning, experimentation, and real-world requirements.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-visual">
                <FiGlobe aria-hidden="true" />
              </div>

              <div className="project-content">
                <p className="project-category">{project.category}</p>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-tags">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <a
                  href={project.liveUrl}
                  className="project-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.title} website`}
                >
                  Visit Live Website <FiExternalLink aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
