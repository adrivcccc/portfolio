import { notFound } from "next/navigation";
import Header from "../../../components/Header";
import ProjectEmbed from "../../../components/ProjectEmbed";
import ProjectLinks from "../../../components/ProjectLinks";
import { projectById, projects } from "../../../lib/content";

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = projectById(id);
  if (!project) return { title: "Projects · Adriana Vasquez" };
  return { title: `${project.title} · Adriana Vasquez` };
}

export default async function ProjectPage({ params }) {
  const { id } = await params;
  const project = projectById(id);
  if (!project) notFound();

  return (
    <main className="page page-project">
      <Header current="projects" />
      <article className="project-detail">
        <h1>{project.title}</h1>
        <p className="card-summary">{project.summary}</p>
        <ProjectLinks links={project.links} />
        {project.embed ? <ProjectEmbed kind={project.embed} /> : null}
      </article>
    </main>
  );
}
