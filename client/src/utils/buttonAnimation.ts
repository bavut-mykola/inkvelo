import type { MouseEvent } from "react";

export function animateButton(
  e: React.MouseEvent<HTMLButtonElement>,
  activeClass: string,
) {
  const button = e.currentTarget;

  button.classList.add(activeClass);

  setTimeout(() => {
    button.classList.remove(activeClass);
  }, 150);
}

// use that code to make button active:
// onClick={(e) => animateButton(e, styles.active)}
