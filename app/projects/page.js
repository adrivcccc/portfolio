import Header from "../../components/Header";
import ProjectCard from "../../components/ProjectCard";
import { projects } from "../../lib/content";

export const metadata = {
  title: "Projects · Adriana Vasquez",
};

export default function ProjectsPage() {
  return (
    <main className="page page-projects">
      <Header current="projects" />
      <section className="gallery" aria-label="Projects">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </section>
    </main>
  );
}
