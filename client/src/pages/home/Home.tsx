import "./home.scss";

import HeroHome from "./sections/hero/HeroHome";
import ShowcaseHome from "./sections/showcases/ShowcasesHome";
import HomeFeatures from "./sections/homeFeatures/HomeFeatures";

function Home() {
  return (
    <>
      <HeroHome />
      <ShowcaseHome />
      <HomeFeatures />
    </>
  );
}

export default Home;
