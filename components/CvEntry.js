"use client";

import { useId, useState } from "react";
import ProjectLinks from "./ProjectLinks";

export default function CvEntry({ entry, project, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <article className="cv-entry">
      <button
        type="button"
        className="cv-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="cv-heading">
          <span className="cv-role">{entry.role}</span>
          <span className="cv-dates">{entry.dates}</span>
        </span>
        <span className="cv-icon" aria-hidden="true">
          {open ? "−" : "+"}
        </span>
      </button>
      {open ? (
        <div className="cv-panel" id={panelId}>
          <p>{project.summary}</p>
          <ProjectLinks links={project.links} />
        </div>
      ) : null}
    </article>
  );
}
