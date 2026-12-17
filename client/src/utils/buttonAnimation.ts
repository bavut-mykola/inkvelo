import type { MouseEvent } from "react";

export function animateButton(
  e: MouseEvent<HTMLElement>,
  activeClass: string,
) {
  const element = e.currentTarget;

  element.classList.add(activeClass);

  setTimeout(() => {
    element.classList.remove(activeClass);
  }, 150);
}

// use that code to make button active:
// onClick={(e) => animateButton(e, styles.active)}
