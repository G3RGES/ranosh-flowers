import FeaturedCollection from "../Components/Home/FeaturedCollection";
import NewArrivals from "../Components/Home/NewArrivals";
import Hero from "./../Components/Home/Hero";
import AboutSection from "../Components/Home/AboutSection";

function Home() {
  return (
    <>
      <main>
        <Hero />
        <FeaturedCollection />
        <NewArrivals />
        <AboutSection variant="teaser" />
      </main>
    </>
  );
}

export default Home;
