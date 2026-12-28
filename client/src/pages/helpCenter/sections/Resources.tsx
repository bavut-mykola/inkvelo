import { animateButton } from "../../../utils/buttonAnimation";
import buttons from "../../graphicDesign/graphicDesign.module.scss";
import styles from "../helpCenter.module.scss";

function ResourceLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      className={buttons.button}
      onClick={(event) => animateButton(event, buttons.active)}
    >
      {children}
    </a>
  );
}

export default function Resources() {
  return (
    <section className={styles.resources}>
      <h2>Learn at your own pace</h2>
      <div className={styles.resource}>
        <div>
          <h3>Documentation</h3>
          <p>Look up tools, settings and workflows.</p>
          <ResourceLink href="/documentation">Read docs</ResourceLink>
        </div>
        <div className={styles.example}>
          <strong>Frames / Layout</strong>
          <div>Padding <span>24 px</span> <span>Gap 16 px</span></div>
        </div>
      </div>
      <div className={styles.resource}>
        <a className={styles.lesson} href="/tutorials">
          <span aria-hidden="true">▷</span>
          <strong>Create your first design</strong>
          <small>Beginner · 8 min</small>
        </a>
        <div>
          <h3>Tutorials</h3>
          <p>Follow a project from a blank canvas to export.</p>
          <ResourceLink href="/tutorials">View tutorials</ResourceLink>
        </div>
      </div>
      <div className={styles.resource}>
        <div>
          <h3>Keyboard Shortcuts</h3>
          <p>Find the keys for the actions you use most.</p>
          <ResourceLink href="/shortcuts">View shortcuts</ResourceLink>
        </div>
        <div className={styles.keys}>
          <div>Move <kbd>V</kbd></div>
          <div>Group selection <kbd>⌘</kbd><kbd>G</kbd></div>
        </div>
      </div>
      <div className={styles.support} id="support">
        <h3>Still need help?</h3>
        <p>Tell us what you’re working on and where you got stuck.</p>
        <ResourceLink href="/contact">Contact us</ResourceLink>
        <ResourceLink href="/support">Get support</ResourceLink>
      </div>
    </section>
  );
}
