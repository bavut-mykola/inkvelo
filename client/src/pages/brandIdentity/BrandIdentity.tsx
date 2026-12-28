import Hero from "./sections/Hero";
import Mark from "./sections/Mark";
import Palette from "./sections/Palette";
import Typography from "./sections/Typography";
import Applications from "./sections/Applications";
import BrandSystem from "./sections/BrandSystem";
import Closing from "./sections/Closing";
import styles from "./brandIdentity.module.scss";

export default function BrandIdentity() {
  return (
    <main className={styles.page}>
      <Hero />
      <Mark />
      <Palette />
      <Typography />
      <Applications />
      <BrandSystem />
      <Closing />
    </main>
  );
}
