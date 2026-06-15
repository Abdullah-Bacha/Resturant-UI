import React from "react";
import { useCartStore } from "../../store/useCartStore";

export default function CartIcon() {
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <button className="relative flex items-center text-white hover:text-gray-300">
      {/* Simple cart icon (could be SVG) */}
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round" 
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.35 2.7a1 1 0 00.9 1.5h12.9M7 13L5 6m2 7l9 0"
        />
      </svg>
      {totalItems > 0 && (
        <span className="absolute -top-1 -right-2 bg-[#00c2e8] text-[#111217] rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
          {totalItems}
        </span>
      )}
    </button>
  );
}
