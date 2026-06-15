import { useEffect, useRef, useState } from "react";

import { categories } from "../../../data/categories";

export default function CategoryList() {
  const listRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = () => {
    const list = listRef.current;
    if (!list) return;

    setCanScrollLeft(list.scrollLeft > 0);
    setCanScrollRight(
      list.scrollLeft + list.clientWidth < list.scrollWidth - 1
    );
  };

  const scrollCategories = (direction) => {
    const list = listRef.current;
    if (!list) return;

    list.scrollBy({
      left: direction * 126,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    updateScrollButtons();

    const list = listRef.current;
    if (!list) return;

    list.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons);

    return () => {
      list.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, []);

  return (
    <section className="w-full px-4 sm:px-6 py-8">
      {/* Scroll Buttons Container */}
      <div className="mb-4 flex items-center justify-end gap-3">
        {/* Previous Button (Left Arrow) */}
        <button
          type="button"
          aria-label="Previous category"
          disabled={!canScrollLeft}
          onClick={() => scrollCategories(-1)}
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

        {/* Next Button (Right Arrow) */}
        <button
          type="button"
          aria-label="Next category"
          disabled={!canScrollRight}
          onClick={() => scrollCategories(1)}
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

      {/* Categories List Slider */}
      <div
        ref={listRef}
        className="flex gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {categories.map((cat) => (
          <button
            key={`cat-${cat.id}`}
            className="group flex w-[100px] sm:w-[118px] shrink-0 flex-col items-center gap-3 text-center cursor-pointer"
          >
            <span
              className="relative flex h-[100px] sm:h-[118px] w-[100px] sm:w-[118px] items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-[1.04] group-hover:shadow-lg"
              style={{ backgroundColor: cat.bgColor }}
            >
              <img
                src={cat.image}
                alt={cat.title}
                width={86}
                height={86}
                className="h-[86px] w-[86px] object-contain"
              />
            </span>
            <span className="min-h-10 text-sm font-bold leading-tight text-white/90 group-hover:text-white transition-colors">
              {cat.title}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
