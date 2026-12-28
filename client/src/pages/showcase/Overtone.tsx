import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import cover from "../../assets/showcases/overtone-detail/overtone-debut-edition.png";
import poster from "../../assets/showcases/overtone-detail/applications-street-poster.png";
import label from "../../assets/showcases/overtone-detail/record-label-side-a.png";
import tickets from "../../assets/showcases/overtone-detail/printed-admission-tickets.png";
import canvas from "../../assets/showcases/overtone-detail/overtone-working-canvas.png";
import { projects, type Project } from "./projects";
import ProjectPreview from "./ProjectPreview";
import styles from "./showcase.module.scss";
import detail from "./overtone.module.scss";

const index = projects.findIndex((project) => project.detail === "/showcase/overtone");
const previous = projects[index - 1];
const next = projects[index + 1];

function Overtone() {
  const [params] = useSearchParams();
  const category = params.get("category");
  const query = category === projects[index].category ? "?category=" + category : "";
  const back = category ? "/showcase" + query + "#gallery" : "/showcase#featured";
  const [preview, setPreview] = useState<Project>();

  return (
    <main className={styles.page}>
      <article className={detail.project}>
        <a href={back} className={styles.glass}>Back to showcase</a>
        <header className={styles.intro}>
          <div>
            <h1>Overtone</h1>
            <p className={styles.category}>Brand identity</p>
          </div>
          <p>
            An identity concept for a series of experimental listening sessions.
            The same off-centre groove links the record, the ticket and the room.
          </p>
        </header>
        <img src={cover} width="1320" height="880" alt="Overtone debut edition with vinyl and ticket" />

        <section className={styles.intro}>
          <h2>Sound on paper</h2>
          <p>
            The wide wordmark holds still while the lines below it seem to move.
            Cobalt and warm white carry across the series. Orange marks what you
            need to find fast, from the side of a record to your ticket at the door.
          </p>
        </section>
        <div className={detail.prints}>
          <img src={poster} loading="lazy" alt="Cobalt Overtone street poster" />
          <img src={label} loading="lazy" alt="Orange label on side A of the record" />
          <img src={tickets} loading="lazy" alt="Printed admission tickets" />
        </div>

        <section className={styles.intro}>
          <h2>Finding the rhythm</h2>
          <p>
            Tighter spacing makes one side of the pattern feel heavier. On the
            poster, a tilted crop sends that weight towards the edge of the page.
          </p>
        </section>
        <img className={styles.canvas} src={canvas} loading="lazy"
          alt="Building the groove pattern in Inkvelo, from ellipses to the final sleeve" />

        <nav aria-label="Adjacent projects">
          <button type="button" aria-haspopup="dialog" onClick={() => setPreview(previous)}>
            <span className={styles.glass}>Previous project</span>
            {previous.title}
          </button>
          <button type="button" aria-haspopup="dialog" onClick={() => setPreview(next)}>
            <span className={styles.glass}>Next project</span>
            {next.title}
          </button>
        </nav>
        <ProjectPreview project={preview} onClose={() => setPreview(undefined)} />
      </article>
    </main>
  );
}

export default Overtone;
