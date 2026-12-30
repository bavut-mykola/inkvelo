import styles from "./renameModal.module.scss";

type MoveToTrashModalProps = {
  onClose: () => void;
  onConfirm: () => void;
};

function MoveToTrashModal({ onClose, onConfirm }: MoveToTrashModalProps) {
  return (
    <div className={styles.overlay}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="trash-title"
        aria-describedby="trash-description"
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
        }}
      >
        <div className={styles.header}>
          <h2 id="trash-title">Move to trash?</h2>
          <button
            type="button"
            className={styles.closeButton}
            aria-label="Close"
            onClick={onClose}
          >
            ×
          </button>
        </div>
        <p id="trash-description" className={styles.description}>
          Are you sure you want to move this item to trash?
          <br />
          You can restore it within 30 days.
        </p>
        <div
          className={styles.actions}
          style={{ marginTop: "var(--spacing-xl)" }}
        >
          <button
            type="button"
            className={styles.cancelButton}
            onClick={onClose}
            autoFocus
          >
            Cancel
          </button>
          <button
            type="button"
            className={styles.saveButton}
            style={{
              background: "var(--color-danger)",
              borderColor: "var(--color-danger)",
              opacity: 1,
            }}
            onClick={onConfirm}
          >
            Move to trash
          </button>
        </div>
      </div>
    </div>
  );
}

export default MoveToTrashModal;
