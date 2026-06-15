// import Navbar from "./components/Navbar/Navbar";

import CategoryList from "../components/features/discovery/CategoryList";
import Dinner from "../components/features/discovery/Dinner";
import Faq from "../components/features/discovery/Faq";
import HeroBanner from "../components/features/discovery/HeroBanner";
import LocalFood from "../components/features/discovery/LocalFood";
import Popular from "../components/features/discovery/Popular";
import PromoCarousel from "../components/features/discovery/PromoCarousel";
import RestaurantGrid from "../components/features/discovery/RestaurantGrid";
import PopularStores from "../components/features/discovery/PopularStores";
import Summar from "../components/features/discovery/Summer";

// import Footer from "./pages/Footer";
export default function Home() {
  return (
  <>
   {/* <div className="bg-[#0A0C17] min-h-screen text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"> */}
          {/* <Navbar /> */}
        <CategoryList />

        <PromoCarousel />

        <RestaurantGrid />
        <HeroBanner />
        <LocalFood />
        <PopularStores />
        <Dinner />
        <Summar />
        <Popular />
        <Faq />

        {/* <div className="mt-10">
          <Footer />
        </div> */}
      {/* </div>
    </div> */}

    </>
  );
}
