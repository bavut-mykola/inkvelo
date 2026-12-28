import Hero from "./sections/Hero";
import WhyInkvelo from "./sections/WhyInkvelo";
import Creation from "./sections/Creation";
import UnfinishedIdea from "./sections/UnfinishedIdea";
import Principles from "./sections/Principles";
import Canvas from "./sections/Canvas";
import Details from "./sections/Details";
import Purpose from "./sections/Purpose";
import LookingAhead from "./sections/LookingAhead";
import Closing from "./sections/Closing";
import styles from "./about.module.scss";

export default function About() {
  return (
    <main className={styles.page}>
      <Hero />
      <WhyInkvelo />
      <Creation />
      <UnfinishedIdea />
      <Principles />
      <Canvas />
      <Details />
      <Purpose />
      <LookingAhead />
      <Closing />
    </main>
  );
}
