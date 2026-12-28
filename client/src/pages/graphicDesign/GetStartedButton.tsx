import type { ReactNode } from "react";
import { useGetStarted } from "../../hooks/useGetStarted";
import { animateButton } from "../../utils/buttonAnimation";
import styles from "./graphicDesign.module.scss";

function GetStartedButton({ children }: { children: ReactNode }) {
  const getStarted = useGetStarted();

  return (
    <button
      type="button"
      className={styles.button}
      onClick={(event) => {
        animateButton(event, styles.active);
        getStarted();
      }}
    >
      {children}
    </button>
  );
}

export default GetStartedButton;
