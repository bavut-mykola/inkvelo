import { useLayoutEffect, useRef, useState } from "react";
import modal from "./renameModal.module.scss";
import styles from "./resetPasswordModal.module.scss";

type ResetPasswordModalProps = {
  email: string;
  onClose: () => void;
};

function ResetPasswordModal({ email, onClose }: ResetPasswordModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isSent, setIsSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  async function sendPasswordResetLink(email: string) {
    const fallback = "Failed to send reset link. Please try again.";
    setErrorMessage("");
    try {
      const res = await fetch(`/api/auth/forgot-password`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setIsSent(true);
      } else {
        const data = await res.json();
        setErrorMessage(data.message || fallback);
      }
    } catch (error) {
      setErrorMessage(fallback);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="reset-password-title"
      aria-describedby="reset-password-description"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={modal.modal}>
        <div className={modal.header}>
          <h2 id="reset-password-title">
            {isSent ? "Check your inbox" : "Reset your password"}
          </h2>
          <button
            type="button"
            className={modal.closeButton}
            aria-label="Close"
            onClick={onClose}
          >
            ×
          </button>
        </div>
        <p id="reset-password-description" className={modal.description}>
          {isSent
            ? "If an account with this email exists, you'll receive a password reset link."
            : "We'll send a password reset link to your account's email address."}
        </p>
        <p className={styles.email}>{email}</p>
        {!isSent && errorMessage && (
          <p
            role="alert"
            className={modal.description}
            style={{ color: "var(--color-danger)" }}
          >
            {errorMessage}
          </p>
        )}
        <div className={`${modal.actions} ${styles.actions}`}>
          <button
            type="button"
            className={modal.cancelButton}
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="button"
            className={modal.saveButton}
            onClick={isSent ? onClose : () => sendPasswordResetLink(email)}
          >
            {isSent ? "Done" : "Send reset link"}
          </button>
        </div>
      </div>
    </dialog>
  );
}

export default ResetPasswordModal;
