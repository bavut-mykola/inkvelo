import { useState } from "react";
import { introduction, layers } from "../articles";
import buttons from "../../../components/navbar/Navbar.module.scss";
import { animateButton } from "../../../utils/buttonAnimation";
import styles from "../documentation.module.scss";

export default function ArticleFooter({ isIntro }: { isIntro: boolean }) {
  const [vote, setVote] = useState<string>();

  return (
    <>
      <div className={styles.next}>
        {isIntro && <a href={layers.path}>Working with layers →</a>}
        <span aria-disabled="true">Auto Layout →</span>
      </div>
      <div className={styles.feedback}>
        <strong>Was this article helpful?</strong>
        {["Yes", "No"].map((choice) => (
          <button
            key={choice}
            type="button"
            className={buttons.logInBtn}
            aria-pressed={vote === choice}
            onClick={(event) => {
              animateButton(event, buttons.active);
              setVote(choice);
            }}
          >
            {choice}
          </button>
        ))}
        <span role="status">{vote && "Thanks for your feedback."}</span>
      </div>
      <nav className={styles.pager} aria-label="Article navigation">
        {isIntro ? (
          <>
            <a href="/">← Back to Inkvelo</a>
            <a href={layers.path}>Working with layers →</a>
          </>
        ) : (
          <>
            <a href={introduction.path}>← Introduction</a>
            <span aria-disabled="true">Auto Layout →</span>
          </>
        )}
      </nav>
    </>
  );
}
