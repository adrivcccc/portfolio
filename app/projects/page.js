import Footer from "../../components/Footer";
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
      <header className="page-intro">
        <h1>Projects</h1>
        <p>Selected work, research, writing, and experience</p>
      </header>
      <section className="gallery" aria-label="Projects">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </section>
      <Footer />
    </main>
  );
}
