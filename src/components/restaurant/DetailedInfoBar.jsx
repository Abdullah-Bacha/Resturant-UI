import React from "react";

export default function DetailedInfoBar({ selectedLocation, setShowLocationModal, setIsFavorite, isFavorite }) {
  return (
    <div className="px-4 md:px-8 py-4 flex items-center justify-between text-sm text-[#94a3b8] font-medium tracking-wide">
      <div className="flex items-center flex-wrap gap-2 md:gap-3">
        <button onClick={() => setShowLocationModal(true)} className="flex items-center gap-1.5 text-[#00c2e8] hover:underline font-semibold">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></svg>
          {selectedLocation}
        </button>
        <span className="text-[#334155]">•</span>
        <div className="flex items-center gap-1.5 text-[#f8fafc]"><span className="text-base">😊</span><span>9.2</span></div>
        <span className="text-[#334155]">•</span>
        <div className="text-[#f8fafc]">Open until 21:00</div>
        <span className="text-[#334155]">•</span>
        <div className="text-[#f8fafc]">Min. order KZT1,500.00</div>
      </div>

      <button onClick={() => setIsFavorite(!isFavorite)} className="p-2.5 rounded-full bg-[#1e293b]/60 border border-white/5">
        <svg className={`w-5 h-5 ${isFavorite ? 'fill-[#00c2e8] stroke-[#00c2e8]' : 'stroke-[#00c2e8] fill-none'}`} viewBox="0 0 24 24" strokeWidth="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      </button>
    </div>
  );
}
