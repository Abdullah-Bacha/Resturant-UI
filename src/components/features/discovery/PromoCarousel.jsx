import { useCallback, useEffect, useRef, useState } from "react";
import { promos } from "../../../data/promos";

export default function PromoCarousel() {

  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const getCarouselMetrics = useCallback(() => {
    const carousel = carouselRef.current;
    const card = carousel?.querySelector("[data-promo-card]");
    if (!carousel || !card) return null;

    const gap = 20;
    const step = card.clientWidth + gap;
    const visibleCards = Math.max(1, Math.round(carousel.clientWidth / step));
    const maxIndex = Math.max(0, promos.length - visibleCards);

    return { carousel, step, maxIndex };
  }, []);

  const scrollToIndex = useCallback(
    (index) => {
      const metrics = getCarouselMetrics();
      if (!metrics) return;

      const nextIndex =
        index > metrics.maxIndex ? 0 : index < 0 ? metrics.maxIndex : index;

      metrics.carousel.scrollTo({
        left: nextIndex * metrics.step,
        behavior: "smooth",
      });

      setActiveIndex(nextIndex);
    },
    [getCarouselMetrics]
  );

  const scrollCarousel = useCallback(
    (direction) => {
      scrollToIndex(activeIndex + direction);
    },
    [activeIndex, scrollToIndex]
  );

  const updateActiveIndex = useCallback(() => {
    const metrics = getCarouselMetrics();
    if (!metrics) return;

    const currentIndex = Math.round(metrics.carousel.scrollLeft / metrics.step);
    setActiveIndex(Math.min(currentIndex, metrics.maxIndex));
  }, [getCarouselMetrics]);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const frame = requestAnimationFrame(updateActiveIndex);
    carousel.addEventListener("scroll", updateActiveIndex, { passive: true });
    window.addEventListener("resize", updateActiveIndex);

    return () => {
      cancelAnimationFrame(frame);
      carousel.removeEventListener("scroll", updateActiveIndex);
      window.removeEventListener("resize", updateActiveIndex);
    };
  }, [updateActiveIndex]);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      scrollCarousel(1);
    }, 3500);

    return () => clearInterval(interval);
  }, [isPlaying, scrollCarousel]);

  return (
    <section className="relative w-full px-4 sm:px-6 pb-16">
      <div
        ref={carouselRef}
        className="flex gap-5 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {promos.map((promo) => (
          <article
            key={promo.id}
            data-promo-card
            className="group relative h-[280px] min-w-full overflow-hidden rounded-2xl bg-[#161929] sm:h-[300px] sm:min-w-[calc((100%_-_20px)/2)] lg:h-[330px]"
          >
            <img
              src={promo.image}
              alt={promo.title}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute bottom-7 left-6 right-6 text-white sm:left-8 sm:right-8">
              <p className="mb-4 text-sm font-extrabold uppercase tracking-wide">
                {promo.location}
              </p>
              <h2 className="max-w-[620px] text-2xl font-extrabold leading-tight sm:text-3xl lg:text-[34px]">
                {promo.title}
              </h2>
              <p className="mt-1 max-w-[560px] text-sm font-semibold sm:text-base">
                {promo.subtitle}
              </p>
            </div>
          </article>
        ))}
      </div>

      <button
        type="button"
        aria-label="Previous promo"
        onClick={() => scrollCarousel(-1)}
        className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#052834] text-[#00c2e8] shadow-lg transition hover:bg-[#073849]"
      >
        <svg
          className="h-6 w-6"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2.5"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        type="button"
        aria-label="Next promo"
        onClick={() => scrollCarousel(1)}
        className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#052834] text-[#00c2e8] shadow-lg transition hover:bg-[#073849]"
      >
        <svg
          className="h-6 w-6"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2.5"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <button
        type="button"
        aria-label={isPlaying ? "Pause carousel" : "Play carousel"}
        onClick={() => setIsPlaying((current) => !current)}
        className="absolute bottom-4 right-6 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white shadow-lg backdrop-blur transition hover:bg-black/75"
      >
        {isPlaying ? (
          <svg
            className="h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M8 5.75A1.75 1.75 0 0 1 9.75 4h.5A1.75 1.75 0 0 1 12 5.75v12.5A1.75 1.75 0 0 1 10.25 20h-.5A1.75 1.75 0 0 1 8 18.25V5.75ZM14 5.75A1.75 1.75 0 0 1 15.75 4h.5A1.75 1.75 0 0 1 18 5.75v12.5A1.75 1.75 0 0 1 16.25 20h-.5A1.75 1.75 0 0 1 14 18.25V5.75Z" />
          </svg>
        ) : (
          <svg
            className="h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M7.5 5.8c0-1.35 1.46-2.19 2.63-1.51l10.1 5.84c1.17.68 1.17 2.36 0 3.04l-10.1 5.84c-1.17.68-2.63-.16-2.63-1.51V5.8Z" />
          </svg>
        )}
      </button>
    </section>
  );
}
