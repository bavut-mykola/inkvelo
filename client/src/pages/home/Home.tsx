import "./home.scss";

import HeroHome from "./sections/hero/HeroHome";
import ShowcaseHome from "./sections/showcases/ShowcasesHome";
import HomeFeatures from "./sections/homeFeatures/HomeFeatures";
import HomeCTA from "./sections/HomeCTA/HomeCTA";

function Home() {
  return (
    <>
      <HeroHome />
      <ShowcaseHome />
      <HomeFeatures />
      <HomeCTA />
    </>
  );
}

export default Home;
