import ContactLine from "../../components/ContactLine";
import CvEntry from "../../components/CvEntry";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { cvEntries, projectById } from "../../lib/content";

export const metadata = {
  title: "About · Adriana Vasquez",
};

export default function AboutPage() {
  return (
    <main className="page page-about">
      <Header current="about" />
      <section className="about-intro">
        <div className="about-portrait" aria-hidden="true">
          <p>Portrait / optional</p>
        </div>
        <div className="about-copy">
          <h1>About</h1>
          <p className="location">Adriana Vásquez · Oaxaca, Mexico · London</p>
          <p>
            I have a background in Physics and recently completed a Master’s degree at Imperial College
            London, pivoting into Electrical Engineering. Outside work I enjoy the city’s museums, parks,
            and restaurants, climbing, the outdoors, and animals. My long-term goal is to own a farm.
          </p>
          <ContactLine />
        </div>
      </section>
      <section className="cv" aria-labelledby="cv-heading">
        <h2 id="cv-heading">Curriculum Vitae</h2>
        <p className="cv-note">Expandable CV rows reveal detail when opened.</p>
        <div className="cv-list">
          {cvEntries.map((entry, index) => (
            <CvEntry
              key={entry.id}
              entry={entry}
              project={projectById(entry.projectId)}
              defaultOpen={index === 0}
            />
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
