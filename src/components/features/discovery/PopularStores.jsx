import React from "react";
import { useNavigate } from "react-router-dom";
import { popularStores } from "../../../data/popularStores";

function PopularStores() {
  const navigate = useNavigate();
  return (
    <section className="w-full px-4 sm:px-6 py-8">
      <div>
        <h2 className="text-2xl font-bold text-white">Popular stores 🛍️!</h2>
        <p className="text-sm text-white/60 mt-2">
          Browse nearby stores with zero delivery fee.
        </p>
      </div>

      <div className="flex flex-wrap gap-10 mt-6 justify-center md:justify-start mt-10">
        {popularStores.map((store) => (
          <div
            key={`store-${store.id}`}
            onClick={() => navigate(`/restaurant/${store.id}`, { state: { restaurant: store } })}
            className="w-[110px] sm:w-[120px] text-center flex flex-col items-center cursor-pointer group"
          >
            <div className="w-[90px] h-[90px] sm:w-[100px] sm:h-[100px] rounded-full overflow-hidden shadow-sm group-hover:scale-105 transition-transform duration-200">
              <img
                src={store.image}
                alt={store.name}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-2 text-sm font-medium text-white line-clamp-2">
              {store.subname || store.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PopularStores;
