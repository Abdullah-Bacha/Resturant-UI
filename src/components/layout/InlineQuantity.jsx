
import React from "react";
import { useCartStore } from "../../store/useCartStore";

export default function InlineQuantity({ item }) {
  const { cart, setSelectedProduct, setDetailQuantity, updateOrder } = useCartStore();
  const existing = cart.find((c) => c.item.id === item.id);
  const quantity = existing ? existing.quantity : 0;

  const handleAdd = (e) => {
    e.stopPropagation(); // Parent card click trigger na ho
    setSelectedProduct(item);
    setDetailQuantity(quantity + 1);
    updateOrder();
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    if (quantity === 0) return;
    setSelectedProduct(item);
    setDetailQuantity(quantity - 1);
    updateOrder();
  };

  // Jab quantity 0 ho (1.png UI)
  if (quantity === 0) {
    return (
      <button
        onClick={handleAdd}
        className="absolute top-0 right-0 w-10 h-10 bg-[#092c3e] text-[#00c2e8] rounded-bl-2xl rounded-tr-xl flex items-center justify-center font-bold text-xl hover:bg-[#0d384f] transition-colors"
      >
        +
      </button>
    );
  }

  // Jab quantity 1 ya zyada ho (2.png UI)
  return (
    <div 
      onClick={(e) => e.stopPropagation()} 
      className="absolute top-0 right-0 h-8 bg-[#092c3e] text-[#00c2e8] rounded-bl-2xl rounded-tr-xl flex items-center gap-3 px-3 font-bold text-sm"
    >
      <button 
        onClick={handleRemove} 
        className="w-6 h-6 rounded-full bg-black/30 flex items-center justify-center text-sm active:scale-95 transition-transform"
      >
        —
      </button>
      <span className="text-white min-w-[12px] text-center">{quantity}</span>
      <button 
        onClick={handleAdd} 
        className="  w-6 h-6 rounded-full bg-black/30 flex items-center justify-center text-lg active:scale-95 transition-transform"
      >
        +
      </button>
    </div>
  );
}