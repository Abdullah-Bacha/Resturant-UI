import AppRoutes from "./routes/AppRoutes";
import AuthScreen from "./pages/AuthScreen";

export default function App() {
  return (
    // <div className="bg-[#0A0C17] min-h-screen text-white">
    //   <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    //     <Navbar />

    //     <CategoryList />

    //     <PromoCarousel />

    //     <RestaurantGrid />
    //     <HeroBanner />
    //     <Local />
    //     <PopularStores />
    //     <Dinner />
    //     <Summer />
    //     <Popular />
    //     <Faq />

    //     <div className="mt-10">
    //       <Footer />
    //     </div>
    //   </div>
    // </div>
  <>
    <AppRoutes />
    <AuthScreen />
  </>
);
}