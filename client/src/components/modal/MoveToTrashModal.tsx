import styles from "./renameModal.module.scss";

type MoveToTrashModalProps = {
  onClose: () => void;
  onConfirm: () => void;
  permanent?: boolean;
  isDeleting?: boolean;
};

function MoveToTrashModal({
  onClose,
  onConfirm,
  permanent = false,
  isDeleting = false,
}: MoveToTrashModalProps) {
  const action = permanent ? "Delete permanently" : "Move to trash";

  return (
    <div className={styles.overlay}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="trash-title"
        aria-describedby="trash-description"
        onKeyDown={(e) => {
          if (e.key === "Escape" && !isDeleting) onClose();
        }}
      >
        <div className={styles.header}>
          <h2 id="trash-title">{action}?</h2>
          <button
            type="button"
            className={styles.closeButton}
            aria-label="Close"
            disabled={isDeleting}
            onClick={onClose}
          >
            ×
          </button>
        </div>
        <p id="trash-description" className={styles.description}>
          {permanent ? (
            <>
              This item will be permanently deleted. This
              <br />
              action cannot be undone.
            </>
          ) : (
            <>
              Are you sure you want to move this item to trash?
              <br />
              You can restore it within 30 days.
            </>
          )}
        </p>
        <div
          className={styles.actions}
          style={{ marginTop: "var(--spacing-xl)" }}
        >
          <button
            type="button"
            className={styles.cancelButton}
            disabled={isDeleting}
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
            }}
            onClick={onConfirm}
            disabled={isDeleting}
          >
            {action}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MoveToTrashModal;
