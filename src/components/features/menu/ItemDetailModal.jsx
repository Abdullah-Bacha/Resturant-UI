import { useCartStore } from "../../store/useCartStore";

export default function ItemDetailModal() {
  const { selectedProduct, detailQuantity, setSelectedProduct, setDetailQuantity, updateOrder } = useCartStore();

  if (!selectedProduct) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-[#181a26] w-full max-w-[540px] rounded-2xl overflow-hidden relative border border-white/5">
        <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4 bg-black/40 text-white p-2 rounded-full z-10">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
        </button>
        <div className="relative h-64 w-full">
          <img src={selectedProduct.image} alt={selectedProduct.title} className="w-full h-full object-cover" />
          {/* Quantity badge displayed at top-right of the image */}
          <span className="absolute top-2 right-2 bg-[#00c2e8] text-[#111217] rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">{detailQuantity}</span>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <h2 className="text-2xl font-black text-white">{selectedProduct.title}</h2>
            <p className="text-xs font-bold text-[#00c2e8] mt-1">KZT {selectedProduct.price}</p>
            <p className="text-sm text-gray-400 mt-3">{selectedProduct.description}</p>
          </div>

          <div className="flex gap-3 pt-4 border-t border-white/5">
            <div className="flex items-center bg-[#11131f] rounded-xl p-1">
              <button onClick={() => setDetailQuantity(Math.max(0, detailQuantity - 1))} className="w-10 h-10 text-lg text-[#00c2e8] font-bold">-</button>
              <span className="w-12 text-center font-bold text-sm">{detailQuantity}</span>
              <button onClick={() => setDetailQuantity(detailQuantity + 1)} className="w-10 h-10 text-lg text-[#00c2e8] font-bold">+</button>
            </div>
            <button onClick={updateOrder} className="flex-1 bg-[#00c2e8] text-[#111217] font-extrabold rounded-xl text-sm h-12">
              Update order &nbsp;KZT {(selectedProduct.price * detailQuantity).toLocaleString()}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}