import { projects } from "../data/projects";

function Projects() {
  return (
    <section id="projects" className="section projects-section">

      <div className="section-title">
        <span>03 — PROJECTS</span>

        <h2>
          Things I've <strong>built.</strong>
        </h2>
      </div>

      <div className="projects-container">

        {projects.map((project) => (
          <article
            className="project-card"
            key={project.number}
          >

            <div className="project-image">

              <img
                src={project.image}
                alt={project.title}
              />

              <div className="project-overlay">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub ↗
                </a>

              </div>

            </div>

            <div className="project-content">

              <div className="project-top">
                <span>{project.number}</span>
                <small>{project.category}</small>
              </div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tech">

                {project.technologies.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}

              </div>

              <div className="project-footer">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>

              </div>

            </div>

          </article>
        ))}

      </div>

    </section>
  );
}

export default Projects;