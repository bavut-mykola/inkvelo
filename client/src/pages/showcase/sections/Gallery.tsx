import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { categories, projects, type Project } from "../projects";
import ProjectPreview from "../ProjectPreview";
import shared from "../showcase.module.scss";
import styles from "./gallery.module.scss";

function Artwork({ project }: { project: Project }) {
  return (
    <>
      <span className={styles.image}>
        <img loading="lazy" src={project.artwork} alt="" />
        <span className={styles.summary}>{project.description}</span>
      </span>
      <span className={styles.caption}>
        <strong>{project.title}</strong>
        <span>{categories[project.category]}</span>
      </span>
    </>
  );
}

function Gallery() {
  const [params, setParams] = useSearchParams();
  const filter = params.get("category");
  const active = filter && Object.hasOwn(categories, filter) ? filter : "all";
  const visible = projects.filter(
    (project) => active === "all" || project.category === active,
  );
  const [preview, setPreview] = useState<Project>();

  return (
    <section id="gallery">
      <h2>Explore the possibilities</h2>
      <div className={styles.filters} role="group" aria-label="Filter by category">
        {Object.entries(categories).map(([key, label]) => (
          <button
            type="button"
            key={key}
            className={key === active ? shared.primary : shared.glass}
            aria-pressed={key === active}
            onClick={() => {
              const search = key === "all" ? "" : { category: key };
              setParams(search, { replace: true });
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <ul className={styles.works} data-category={active} aria-live="polite">
        {visible.map((project) => (
          <li key={project.title}>
            {project.detail ? (
              <a href={project.detail + "?category=" + active}>
                <Artwork project={project} />
              </a>
            ) : (
              <button type="button" onClick={() => setPreview(project)} aria-haspopup="dialog">
                <Artwork project={project} />
              </button>
            )}
          </li>
        ))}
      </ul>
      <ProjectPreview project={preview} onClose={() => setPreview(undefined)} />
    </section>
  );
}

export default Gallery;
