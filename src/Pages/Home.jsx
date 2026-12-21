import FeaturedCollection from "../Components/Home/FeaturedCollection";
import NewArrivals from "../Components/Home/NewArrivals";
import Hero from "./../Components/Home/Hero";

function Home() {
  return (
    <>
      <main>
        <Hero />
        <FeaturedCollection />
        <NewArrivals />
      </main>
    </>
  );
}

export default Home;
