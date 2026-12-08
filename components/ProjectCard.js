import FragmentsPreview from "./FragmentsPreview";
import ProjectEmbed from "./ProjectEmbed";
import ProjectLinks from "./ProjectLinks";

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="card-media">
        {project.media === "fragments" ? <FragmentsPreview /> : null}
        {project.media === "icon" ? (
          <img className="card-icon" src={project.icon} alt={project.iconAlt} />
        ) : null}
      </div>
      <h2>{project.title}</h2>
      <p className="card-meta">
        {project.role} · {project.dates}
      </p>
      <p className="card-summary">{project.summary}</p>
      <ProjectLinks links={project.links} />
      {project.embed ? <ProjectEmbed kind={project.embed} /> : null}
    </article>
  );
}
