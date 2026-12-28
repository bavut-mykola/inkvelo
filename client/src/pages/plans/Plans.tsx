import { useState } from "react";
import SubscriptionModal from "./SubscriptionModal";
import { comparisonRows, plans, type PaidPlan } from "./plansData";
import styles from "./plans.module.scss";

export default function Plans() {
  const [yearly, setYearly] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PaidPlan | null>(null);
  const features = comparisonRows(yearly);

  return (
    <main className={styles.page}>
      <h1>Pricing</h1>
      <p>Choose a plan for the way you create.</p>
      <div className={styles.toggle} role="group" aria-label="Billing period">
        <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>
          Monthly
        </button>
        <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>
          Yearly
        </button>
      </div>

      <div className={styles.cards} aria-live="polite">
        {plans.map((plan) => {
          const free = plan.name === "Free";
          return (
            <article key={plan.name} className={plan.name === "Plus" ? styles.plus : undefined}>
              <h2>{plan.name}</h2>
              <p>{plan.description}</p>
              <p className={styles.price}>
                <strong>${yearly ? plan.yearly : plan.monthly}</strong> / month
              </p>
              <p>{free ? "Free forever" : yearly ? `$${plan.yearly * 12} billed yearly` : "Billed monthly"}</p>
              {free ? (
                <span className={styles.currentPlan}>Your current plan</span>
              ) : (
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={(event) => {
                    event.currentTarget.focus();
                    setSelectedPlan(plan);
                  }}
                >
                  Subscribe to {plan.name}
                </button>
              )}
            </article>
          );
        })}
      </div>

      <div className={styles.heading}>
        <h2 id="compare-plans">Compare plans</h2>
        <p>Illustrative prices and limits</p>
      </div>
      <div className={styles.comparison}>
        <table aria-labelledby="compare-plans">
          <thead>
            <tr>
              <th scope="col">Feature</th>
              {plans.map(({ name }) => <th key={name} scope="col">{name}</th>)}
            </tr>
          </thead>
          <tbody>
            {features.map(([feature, free, plus, pro]) => (
              <tr key={feature}>
                <th scope="row">{feature}</th>
                <td>{free}</td>
                <td>{plus}</td>
                <td>{pro}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selectedPlan && (
        <SubscriptionModal
          plan={selectedPlan}
          yearly={yearly}
          onClose={() => setSelectedPlan(null)}
        />
      )}
    </main>
  );
}
