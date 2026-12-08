import Link from "next/link";

export default function ProjectCard({ project }) {
  const href = `/projects/${project.id}`;

  return (
    <article className="project-card">
      <Link href={href} className="card-media" aria-label={project.title}>
        {project.media === "fragments" ? (
          <span className="fragments-pair">
            <video
              src="/imgs/queue-scroll-transparent.webm"
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
            />
            <img src="/imgs/shelf-3-lab-notebooks.png" alt="" />
          </span>
        ) : null}
        {project.media === "icon" ? (
          <img className="card-icon" src={project.icon} alt={project.iconAlt} />
        ) : null}
        {project.media === "figure" ? (
          <img className="card-figure" src={project.icon} alt={project.iconAlt} />
        ) : null}
      </Link>
      <p className="card-meta">
        <Link href={href}>
          {project.role} · {project.dates}
        </Link>
      </p>
    </article>
  );
}
