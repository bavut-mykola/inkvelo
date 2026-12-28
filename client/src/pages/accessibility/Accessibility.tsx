import styles from "./accessibility.module.scss";

function InterfaceExample() {
  return (
    <figure>
      <div className={styles.example} aria-hidden="true">
        <strong>Email address</strong>
        <div className={styles.focus} />
        <div className={styles.panel}>
          <strong>
            Typography
            <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor">
              <path d="M1 5h18M1 15h18" />
              <circle cx="7" cy="5" r="2.5" />
              <circle cx="13" cy="15" r="2.5" />
            </svg>
          </strong>
          <div>Font family<span>Manrope</span></div>
          <div>Weight and style<span>Medium</span></div>
          <div>Size<span>24</span></div>
          <div>Line height</div>
          <div>Letter spacing</div>
        </div>
      </div>
      <figcaption>
        Existing Inkvelo designs show a focused field and the editor’s labelled typography controls.
      </figcaption>
    </figure>
  );
}

export default function Accessibility() {
  return (
    <main className={styles.page}>
      <header>
        <h1>Creativity should be<br />accessible to everyone.</h1>
        <p>Inkvelo is being designed for people who create in different ways. Our goal is to make common tasks easier to find, understand and complete, whether someone uses a mouse, a keyboard or assistive technology.</p>
      </header>
      <section className={styles.design}>
        <div>
          <h2>Designing for accessibility.</h2>
          <h3>Keyboard navigation and focus</h3>
          <p>We aim to make common actions reachable by keyboard. A predictable focus order and a visible focus indicator help people see where they are when they move between controls.</p>
          <h3>Readable type and clear controls</h3>
          <p>We consider text size, spacing and colour contrast together. Controls should have clear labels, and important states should be recognisable through cues such as text or an outline alongside colour.</p>
          <h3>Assistive technology</h3>
          <p>We plan to test how controls expose their names and states, and how editor workflows behave with screen readers and other assistive technologies.</p>
        </div>
        <InterfaceExample />
      </section>
      <section className={styles.commitment}>
        <h2>Our ongoing<br />commitment.</h2>
        <div>
          <p>Accessibility is an ongoing part of development. We aim to identify barriers as Inkvelo evolves by reviewing designs, testing common workflows and learning where people encounter difficulties.</p>
          <p>We’ll use those findings to prioritise fixes and revisit changes as the product develops.</p>
        </div>
      </section>
      <section className={styles.feedback}>
        <div>
          <h2>Help us improve.</h2>
          <p>If something gets in your way, tell us what you were trying to do and what happened. If you’re comfortable sharing your browser, device or assistive technology, that context can help us investigate.</p>
        </div>
        <a href="/contact">Contact us</a>
      </section>
    </main>
  );
}
