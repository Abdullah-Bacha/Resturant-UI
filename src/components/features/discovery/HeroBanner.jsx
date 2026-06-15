import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { baners } from "../../../data/baner";

function HeroBanner() {
  const navigate = useNavigate();

        const carouselRef = useRef(null);
        const [canScrollLeft, setCanScrollLeft] = useState(false);
        const [canScrollRight, setCanScrollRight] = useState(false);
      
        const updateScrollButtons = () => {
          const carousel = carouselRef.current;
          if (!carousel) return;
      
          setCanScrollLeft(carousel.scrollLeft > 0);
          setCanScrollRight(
            carousel.scrollLeft + carousel.clientWidth < carousel.scrollWidth - 1
          );
        };
      
        useEffect(() => {
          updateScrollButtons();
          const carousel = carouselRef.current;
          if (!carousel) return;
      
          carousel.addEventListener("scroll", updateScrollButtons, { passive: true });
          window.addEventListener("resize", updateScrollButtons);
      
          return () => {
            carousel.removeEventListener("scroll", updateScrollButtons);
            window.removeEventListener("resize", updateScrollButtons);
          };
        }, []);
      
        const handleScroll = (direction) => {
          if (carouselRef.current) {
            carouselRef.current.scrollBy({
              left: direction * 350,
              behavior: "smooth",
            });
          }
        };
     
          return (
            <section className="w-full px-4 sm:px-6 py-8">
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-2xl font-bold">
                    🍔 Up to -50% in restaurants!
                  </h2>
                  <p className="text-sm text-white/60 mt-2">
                    Browse nearby restaurants with zero delivery fee.
                  </p>
                </div>
                {/* Arrow Buttons */}
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => handleScroll(-1)}
                    disabled={!canScrollLeft}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#052834] text-[#00c2e8] transition-all duration-200 hover:bg-[#073849] hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-20 disabled:hover:scale-100"
                  >
                    <svg
                      className="h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="3"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleScroll(1)}
                    disabled={!canScrollRight}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#052834] text-[#00c2e8] transition-all duration-200 hover:bg-[#073849] hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-20 disabled:hover:scale-100"
                  >
                    <svg
                      className="h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="3"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="relative">
                {/* Carousel */}
                <div
                  ref={carouselRef}
                  className="flex gap-4 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {baners.map((b) => (
                    <div
                      key={`hero-${b.id}`}
                      onClick={() => navigate(`/restaurant/${b.id}`, { state: { restaurant: b } })}
                      className="min-w-[240px] sm:min-w-[280px] rounded-lg overflow-hidden bg-[#161929] hover:shadow-lg transition flex flex-col cursor-pointer"
                    >
                      {/* Image */}
                      <div className="relative h-[180px] overflow-hidden">
                        <img
                          src={b.image}
                          alt={b.name}
                          className="h-full w-full object-cover hover:scale-105 transition duration-300"
                        />
                        {/* Badges */}
                        {(b.discount || b.button) && (
                          <div className="absolute top-0 left-0 right-0 flex flex-wrap gap-2 p-3 bg-gradient-to-b from-black/80 to-transparent">
                            {b.discount && (
                              <span className="bg-[#71D2F6] text-black text-xs font-semibold px-2 py-1 rounded-full">
                                {b.discount}
                              </span>
                            )}
                            {b.button && (
                              <span className="bg-black/60 text-white text-xs font-semibold px-2 py-1 rounded-full">
                                {b.button}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Details */}
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        {/* Top Section: Title & Time */}
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div className="flex-1">
                            <h3 className="text-sm font-bold text-white truncate">
                              {b.name}
                            </h3>
                            <p className="text-xs text-white/70">{b.subname}</p>
                          </div>
                          <div className="text-right">
                            <span className="inline-block bg-[#202337] text-[#00c2e8] text-xs font-semibold px-3 py-1 rounded-full">
                              {b.time}
                            </span>
                          </div>
                        </div>

                        {/* Dotted Line Separator */}
                        <div className="mb-3 border-b border-dashed border-white/20"></div>

                        {/* Bottom Section: Info */}
                        <div className="flex items-center gap-2 text-xs text-white/70">
                          <span>🚲 KZT 0</span>
                          <span>·</span>
                          <span>🏪</span>
                          <span>·</span>
                          <span>😊 {b.rating}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
}

export default HeroBanner
