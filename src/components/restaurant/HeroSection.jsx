import React from "react";

export default function HeroSection({ restaurant }) {
  return (
    <div className="relative h-96 md:h-80 overflow-hidden">
      <img src={restaurant.image} alt={restaurant.name} className="absolute inset-0 w-full h-full object-cover opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      <div className="absolute bottom-6 left-6">
        <h1 className="text-3xl md:text-5xl font-bold">{restaurant.name}</h1>
        <p className="mt-2 text-lg text-white/90">{restaurant.subname}</p>
      </div>
    </div>
  );
}
