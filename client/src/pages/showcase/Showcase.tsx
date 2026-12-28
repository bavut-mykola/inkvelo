import { useLayoutEffect } from "react";
import Hero from "./sections/Hero";
import FeaturedWork from "./sections/FeaturedWork";
import Gallery from "./sections/Gallery";
import BehindTheDesign from "./sections/BehindTheDesign";
import Closing from "./sections/Closing";
import styles from "./showcase.module.scss";

function Showcase() {
  useLayoutEffect(() => {
    const section = window.location.hash.slice(1);
    if (section === "gallery" || section === "featured") {
      document.getElementById(section)?.scrollIntoView();
    }
  }, []);

  return (
    <main className={styles.page}>
      <Hero />
      <FeaturedWork />
      <Gallery />
      <BehindTheDesign />
      <Closing />
    </main>
  );
}

export default Showcase;
