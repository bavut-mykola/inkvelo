import styles from "../workspace.module.scss";
import filesIcon from "../../../assets/icons/empty-files.svg";
import newItemIcon from "../../../assets/icons/new-item-icon.svg";
import { animateButton } from "../../../utils/buttonAnimation";

function Files() {
  return (
    <section className={styles.content} aria-labelledby="files-heading">
      <img className={styles.viewIcon} src={filesIcon} alt="" />

      <h1 id="files-heading">No design files yet</h1>

      <p>Create your first design file to get started.</p>

      <button
        type="button"
        className={styles.newFileButton}
        onClick={(e) => animateButton(e, styles.active)}
      >
        <img src={newItemIcon} alt="" />
        New design file
      </button>
    </section>
  );
}

export default Files;
