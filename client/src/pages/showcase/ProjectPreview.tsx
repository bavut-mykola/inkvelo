import { useEffect, useRef } from "react";
import { categories, type Project } from "./projects";
import styles from "./showcase.module.scss";

type PreviewProps = {
  project?: Project;
  onClose: () => void;
};

function ProjectPreview({ project, onClose }: PreviewProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (project) dialog.current?.showModal();
  }, [project]);

  return (
    <dialog
      className={styles.preview}
      ref={dialog}
      aria-labelledby="preview-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
    >
      {project && (
        <div className={styles.previewContent}>
          <img src={project.preview ?? project.artwork} alt={project.title} />
          <div>
            <h2 id="preview-title">{project.title}</h2>
            <p className={styles.category}>{categories[project.category]}</p>
            <p>{project.description}</p>
            <form method="dialog">
              <button className={styles.glass} type="submit">
                Close preview
              </button>
            </form>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default ProjectPreview;
