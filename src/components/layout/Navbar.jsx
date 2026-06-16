import { useEffect, useState } from "react";
import { useCartStore } from "../../store/useCartStore";
import LocationSelector from "./LocationSelector";
import { useLocation } from "react-router-dom";

const countries = [
  { code: "FI", name: "Finland" },
  { code: "EE", name: "Estonia" },
  { code: "DE", name: "Germany" },
  { code: "", name: "Pakistan" },
];

export default function CombinedNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { isCheckoutStage, getTotalItems, getCartSubtotal, setIsCartOpen, setIsCheckoutStage } = useCartStore();
  const location = useLocation();
  const isRestaurantPage = location.pathname.startsWith("/restaurant");

  // Call store functions to get active values
  const totalItemsCount = getTotalItems();
  const cartSubtotal = getCartSubtotal();

  if (isCheckoutStage) {
    return null;
  }

  return (
    <nav className={`sticky top-0 z-50 w-full border-b border-white/10 shadow-md bg-[#0A0C17] transition-colors duration-300 ${
      isScrolled ? "bg-[#161929]" : "bg-[#0A0C17]"
    }`}>
      <div className="flex w-full flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <Logo />
          <LocationSelector />
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 justify-center items-center">
          <div className="relative flex items-center group w-full max-w-[320px] transition-all duration-300 ease-in-out hover:max-w-[500px] focus-within:max-w-[500px]">
            <svg
              className="absolute left-4 w-5 h-5 text-gray-200 transition-colors duration-300 pointer-events-none group-focus-within:text-blue-500"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>

            <input
              type="text"
              placeholder="Search in Wolt..."
              className="w-full bg-[#292E45] border border-transparent rounded-full pl-12 pr-4 py-2 font-semibold placeholder:text-gray-500 focus:bg-[#292E45] focus:border-gray-200 focus:ring-2 focus:ring-white"
            />
          </div>
        </div>

        {/* Auth / Cart Actions */}
        <div className="flex items-center gap-4">
          {(() => {
            if (isRestaurantPage) {
              if (totalItemsCount > 0) {
                return (
                  <button
                    onClick={() => setIsCartOpen(true)}
                    className="w-full max-w-xs bg-[#00c2e8] text-[#111217] font-extrabold py-2 px-4 rounded-xl flex items-center justify-between shadow-lg gap-8"
                  >
                    <div className="flex items-center gap-2">
                      <span className="bg-[#111217] text-[#00c2e8] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                        {totalItemsCount}
                      </span>
                      <span className="text-sm tracking-wide">View order</span>
                    </div>
                    <span className="text-sm tracking-wide">KZT {cartSubtotal.toLocaleString()}</span>
                  </button>
                );
              }
              return null;
            } else {
              if (totalItemsCount > 0) {
                return (
                  <button
                    onClick={() => setIsCartOpen(true)}
                    className="w-full max-w-xs bg-[#00c2e8] text-[#111217] font-extrabold py-2 px-4 rounded-xl flex items-center justify-between shadow-lg gap-8"
                  >
                    <div className="flex items-center gap-2">
                      <span className="bg-[#111217] text-[#00c2e8] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                        {totalItemsCount}
                      </span>
                      <span className="text-sm tracking-wide">View order</span>
                    </div>
                    <span className="text-sm tracking-wide">KZT {cartSubtotal.toLocaleString()}</span>
                  </button>
                );
              }
              return (
                <>
                  <button 
                    onClick={() => setIsCheckoutStage(true)}
                    className="text-white hover:text-gray-300 cursor-pointer rounded-xl px-3 py-2"
                  >
                    Login
                  </button>
                  <button  
                    onClick={() => setIsCheckoutStage(true)}
                    className="bg-[#052834] text-white px-4 py-2 rounded-xl hover:bg-[#052834]/70 cursor-pointer"
                  >
                    Sign up
                  </button>
                </>
              );
            }
          })()}
        </div>
      </div>
    </nav>
  );
}

function Logo() {
  const fullText = "WoltClone";
  const [displayText, setDisplayText] = useState("");
  const [isFinished, setIsFinished] = useState(false);


  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayText((prev) => prev + fullText.charAt(index));
        index++;
      } else {
        clearInterval(interval);
        setIsFinished(true);
      }
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-2xl font-playwrite text-white font-bold min-w-[140px] flex items-center">
      {displayText}
      {!isFinished && (
        <span className="w-[3px] h-[24px] bg-[#00c2e8] ml-1 animate-pulse" />
      )}
    </div>
  );
}