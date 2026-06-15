import React from "react";
import { useCartStore } from "../../store/useCartStore";
import LocationSelector from "./LocationSelector";
export default function OrderDetailsModal({
  isOpen,
  onClose,
  orderType,
  setOrderType,
  deliveryTime,
  setDeliveryTime,
  selectedLocation,
  setSelectedLocation,
}) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-[#181a26] w-full max-w-[420px] rounded-2xl p-6 relative border border-white/5 h-[530px]">
        <button onClick={onClose} className="absolute top-5 right-5 bg-[#222533] text-white p-2 rounded-full">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <h2 className="text-2xl font-extrabold text-white mb-5">Order details</h2>
          <div className="bg-[#11131f] p-1 rounded-xl flex mb-6">
            <button type="button" onClick={() => setOrderType("delivery")} className={`flex-1 py-3 rounded-xl text-sm font-bold ${orderType === "delivery" ? "bg-[#2e324d] text-[#00c2e8]" : "text-gray-400"}`}>🚴 Delivery</button>
            <button type="button" onClick={() => setOrderType("pickup")} className={`flex-1 py-3 rounded-xl text-sm font-bold ${orderType === "pickup" ? "bg-[#2e324d] text-[#00c2e8]" : "text-gray-400"}`}>🚶 Pickup</button>
          </div>
          <div className="mb-6">
            <label className="block text-base font-bold text-white mb-2">Where?</label>
            {/* LocationSelector component expects value and onChange props */}
            <LocationSelector value={selectedLocation} onChange={setSelectedLocation} />
          </div>
          {/* Cart items list with edit/remove */}
          <div className="space-y-4 mb-6">
            {useCartStore.getState().cart.map((c) => (
              <div key={c.item.id} className="flex items-center justify-between border-b border-gray-700 pb-2">
                <div className="flex items-center gap-2">
                  <img src={c.item.image} alt={c.item.title} className="w-12 h-12 object-cover rounded" />
                  <div>
                    <p className="font-medium text-white">{c.item.title}</p>
                    <p className="text-sm text-gray-400">{c.item.price} KZT</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => { useCartStore.getState().setDetailQuantity(c.quantity - 1); useCartStore.getState().updateOrder(); }} className="w-6 h-6 flex items-center justify-center bg-gray-600 rounded text-white">-</button>
                  <span className="text-white">{c.quantity}</span>
                  <button onClick={() => { useCartStore.getState().setDetailQuantity(c.quantity + 1); useCartStore.getState().updateOrder(); }} className="w-6 h-6 flex items-center justify-center bg-gray-600 rounded text-white">+</button>
                  <button onClick={() => { useCartStore.getState().setDetailQuantity(0); useCartStore.getState().updateOrder(); }} className="text-red-500">Remove</button>
                </div>
              </div>
            ))}
          </div>
          {/* Recommended items placeholder */}
          <div className="mt-4">
            <h3 className="text-lg font-semibold text-white mb-2">Recommended for you</h3>
            <p className="text-gray-400">(Recommended items will appear here)</p>
          </div>
        <button type="button" onClick={onClose} className="w-full py-3.5 bg-[#00c2e8] text-[#111217] font-extrabold rounded-xl text-sm mt-6">Done</button>
      </div>
    </div>
  );
}
