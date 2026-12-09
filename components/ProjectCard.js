import Link from "next/link";
import { numberEmbossMarkup } from "./numberMark";

export default function ProjectCard({ project, index }) {
  const href = `/projects/${project.id}`;
  const digit = numberEmbossMarkup(String(index + 1), {
    id: `card-num-${project.id}`,
    pad: 6,
    gap: 8,
    decorative: true,
  });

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
      <Link href={href} className="card-caption">
        <span className="card-index" dangerouslySetInnerHTML={{ __html: digit }} />
        <span className="card-lines">
          <span className="card-name">{project.title}</span>
          <span className="card-role">{project.role}</span>
        </span>
      </Link>
    </article>
  );
}
