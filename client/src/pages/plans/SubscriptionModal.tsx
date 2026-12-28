import { useLayoutEffect, useRef, useState } from "react";
import type { PaidPlan } from "./plansData";
import styles from "./plans.module.scss";

type SubscriptionModalProps = {
  plan: PaidPlan;
  yearly: boolean;
  onClose: () => void;
};

export default function SubscriptionModal({ plan, yearly, onClose }: SubscriptionModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);

  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  function dismiss() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onClose();
    } else {
      setClosing(true);
    }
  }

  return (
    <dialog
      ref={dialog}
      className={styles.modal}
      aria-labelledby="subscription-title"
      aria-describedby="subscription-description"
      data-closing={closing}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const [close, subscribe] = event.currentTarget.querySelectorAll("button");
        if (event.shiftKey ? event.target === close : event.target === subscribe) {
          event.preventDefault();
          (event.shiftKey ? subscribe : close).focus();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
      onAnimationEnd={(event) => {
        if (closing && event.target === event.currentTarget) onClose();
      }}
    >
      <div className={styles.panel}>
        <header>
          <h2 id="subscription-title">Inkvelo {plan.name}</h2>
          <button type="button" aria-label="Close" onClick={dismiss}>×</button>
        </header>
        <p id="subscription-description">{plan.summary}</p>
        <p className={styles.price}>
          <strong>${yearly ? plan.yearly : plan.monthly}</strong> / month
        </p>
        {yearly && <p>${plan.yearly * 12} billed yearly</p>}
        <h3>Everything in {plan.previous}, plus:</h3>
        <ul>
          {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
        <button type="button" aria-disabled="true">
          Subscribe to {plan.name}
        </button>
      </div>
    </dialog>
  );
}
