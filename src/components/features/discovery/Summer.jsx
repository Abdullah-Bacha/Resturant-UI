import React from "react";
import { useNavigate } from "react-router-dom";
import { summar } from "./../../../data/summar";

function Summar() {
  const navigate = useNavigate();
  return (
    <section className="w-full px-4 sm:px-6 py-8">
      <div>
        <h2 className="text-2xl font-bold text-white">Hot Summer Deals ☀️</h2>
      </div>

      <div className="flex flex-wrap gap-4 mt-10 justify-center md:justify-start">
        {summar.map((store) => (
          <div
            key={`summer-${store.id}`}
            onClick={() => navigate(`/restaurant/${store.id}`, { state: { restaurant: store } })}
            className="w-[140px] sm:w-[160px] bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden cursor-pointer group hover:scale-[1.02] transition-transform duration-200 shadow-lg"
          >
            <div className="w-full h-[120px] overflow-hidden">
              <img
                src={store.image}
                alt={store.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            </div>
            <div className="p-3 text-left">
              <p className="text-sm font-semibold text-white truncate">
                {store.subname || store.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Summar;
