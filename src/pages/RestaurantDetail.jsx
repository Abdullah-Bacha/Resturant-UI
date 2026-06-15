import InlineQuantity from "../components/layout/InlineQuantity";
import { useLocation, useParams } from "react-router-dom";
import menuData from "../data/menu";
import { restaurants } from "../data/restaurants";
import { useRef, useState } from "react";
import { useCartStore } from "../store/useCartStore";
import HeroSection from "../components/restaurant/HeroSection";
import DetailedInfoBar from "../components/restaurant/DetailedInfoBar";
import LocationSelector from "../components/layout/LocationSelector";

export default function RestaurantDetail() {
  const location = useLocation();
  const { id } = useParams();

  const restaurant =
    location?.state?.restaurant ??
    restaurants.find((r) => r.id === Number(id));

  const sectionRefs = useRef({});

  // Local UI States
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState("Choose location");
  const [orderType, setOrderType] = useState("delivery");

  const [deliveryTime, setDeliveryTime] = useState("standard");
  const [isFavorite, setIsFavorite] = useState(false);

  // Zustand Global States & Actions
  // Update your destructuring at the top of the component
  const {
    cart,
    selectedProduct,
    detailQuantity,
    isCartOpen,
    isCheckoutStage,
    addCutlery,
    setSelectedProduct,
    setDetailQuantity,
    setIsCartOpen,
    setIsCheckoutStage,
    toggleCutlery,
    updateOrder,
    modifyCartItem,
    addInlineItem, // <-- Added
    getTotalItems,
    getCartSubtotal,
    removeFromCart,
  } = useCartStore();



  const totalItemsCount = getTotalItems();
  const cartSubtotal = getCartSubtotal();

  const scrollToCategory = (cat) => {
    const el = sectionRefs.current[cat];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!restaurant) {
    return (
      <div className="p-8 text-white bg-[#111217] min-h-screen">
        Restaurant not found.
      </div>
    );
  }





  // Final Stage: Checkout Auth Screen
  if (isCheckoutStage) {
    return (
      <div className="bg-[#111217] min-h-screen text-white flex flex-col items-center justify-center p-6 antialiased">
        <div className="w-full max-w-md text-center space-y-4">
          <h1 className="text-4xl font-serif font-extrabold tracking-tight italic">Wolt</h1>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Create an account or log in</h2>
            <p className="text-sm text-gray-400">Log in below or create a new Wolt account.</p>
          </div>

          <div className="space-y-3">
            <button className="w-full py-3.5 bg-[#1a1d2e] rounded-xl font-bold flex items-center justify-center gap-3 border border-white/5 hover:bg-[#23273f] transition-all">
              <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Continue with Google
            </button>
            <button className="w-full py-3.5 bg-white text-black rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-gray-100 transition-all">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.05 2.26.68 3.08.68.74 0 1.83-.73 3.31-.62 2.65.11 3.97 1.48 4.1 1.65-2.52 1.48-2.06 4.96.42 5.92-.76 2.13-1.95 4.34-2.91 5.34zm-5.05-13.6c-.2-2.22 1.65-4.14 3.75-4.32.32 2.45-2.12 4.41-3.75 4.32z" />
              </svg>
              Continue with Apple
            </button>
            <button className="w-full py-3.5 bg-[#2d68e6] rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-[#255bc4] transition-all">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H7.5v-3H10V9.5C10 7.03 11.46 5.6 13.72 5.6c1.09 0 2.23.2 2.23.2v2.45h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 3H13.06v6.8c4.56-.93 8-4.96 8-9.8z" />
              </svg>
              Continue with Facebook
            </button>
          </div>

          <div className="relative flex items-center justify-center py-2">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
            <span className="relative bg-[#111217] px-3 text-xs text-gray-500 uppercase tracking-wider">or continue with email</span>
          </div>

          <div className="space-y-4">
            <div className="text-left">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">Enter your email</label>
              <input type="email" className="w-full bg-[#1b1e30] border border-transparent focus:border-[#00c2e8] rounded-xl p-3.5 text-sm text-white focus:outline-none" />
            </div>
            <button onClick={() => setIsCheckoutStage(false)} className="text-xs text-[#00c2e8] underline block mt-2">← Back to Menu</button>
          </div>
        </div>
      </div>
    );
  }






  return (
    <div className="bg-[#111217] min-h-screen text-white relative">
      {/* HERO */}
      <HeroSection restaurant={restaurant} />

      {/* DETAILED INFO BAR */}
      <DetailedInfoBar
        selectedLocation={selectedLocation}
        setShowLocationModal={setShowLocationModal}
        setIsFavorite={setIsFavorite}
        isFavorite={isFavorite}
      />

      {/* CATEGORY BAR */}
      <div className="sticky top-[140px] md:top-[70px] bg-[#141622] z-40 border-b border-white/10 py-4 transition-all duration-300">
        <div className="flex overflow-x-auto gap-4 px-4 md:px-8">
          {menuData.map((cat) => (
            <button key={cat.category} onClick={() => scrollToCategory(cat.category)} className="whitespace-nowrap text-sm hover:text-[#00c2e8]">
              {cat.category}
            </button>
          ))}
        </div>
      </div>

      {/* Recommended Products */}
      {/* <div className="mt-8 px-4 md:px-8">
        <h2 className="text-xl font-bold mb-4 text-white">Recommended for you</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {menuData[0].items.slice(0, 4).map(item => {
            const cartItem = cart?.find((c) => c.item.id === item.id);
            const quantity = cartItem ? cartItem.quantity : 0;

            return (
              <div key={item.id} onClick={() => setSelectedProduct(item)} className="flex bg-[#141622] border border-white/[0.02] rounded-xl p-3 justify-between items-center min-h-[120px] hover:bg-[#181a29] cursor-pointer">
                <div className="flex flex-col justify-between flex-1 h-full pr-3">
                  <div>
                    <h3 className="text-sm font-bold text-white line-clamp-1">{item.title}</h3>
                    <p className="text-xs text-[#626884] mt-1 line-clamp-2">{item.description}</p>
                  </div>
                  <p className="text-xs font-bold text-[#00c2e8] mt-3">KZT {Number(item.price).toLocaleString()}</p>
                </div>
                <div className="relative w-[130px] h-[100px] flex-shrink-0">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover rounded-xl" />

                  {quantity > 0 ? (
                    <div className="absolute top-0 right-0 bg-[#06242a] flex items-center gap-3 px-3 py-1 rounded-bl-2xl rounded-tr-xl text-white">
                      <button
                        onClick={(e) => { e.stopPropagation(); modifyCartItem(item.id, -1); }}
                        className="text-[#00c2e8] text-xl font-bold"
                      >
                        -
                      </button>
                      <span className="text-sm font-medium">{quantity}</span>
                      <button
                        onClick={(e) => { e.stopPropagation(); modifyCartItem(item.id, 1); }}
                        className="text-[#00c2e8] text-xl font-bold"
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={(e) => { e.stopPropagation(); addInlineItem(item); }}
                      className="absolute top-0 right-0 bg-gray-600/90 hover:bg-gray-500 transition-colors flex items-center justify-center w-10 h-8 rounded-bl-2xl rounded-tr-xl text-white text-xl font-bold"
                    >
                      +
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div> */}


      {/* MENU ITEMS GRID — All Categories */}
      <div className="px-4 md:px-8 py-6 space-y-12">
        {menuData.map((section) => (
          <section key={section.category} ref={(el) => (sectionRefs.current[section.category] = el)}>
            <h2 className="text-xl font-bold mb-6 text-white tracking-wide uppercase">{section.category}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {section.items.map((item) => {
                const cartItem = cart?.find((c) => c.item.id === item.id);
                const quantity = cartItem ? cartItem.quantity : 0;

                return (
                  <div key={item.id} onClick={() => setSelectedProduct(item)} className="flex bg-[#141622] border border-white/[0.02] rounded-xl p-3 justify-between items-center min-h-[120px] hover:bg-[#181a29] cursor-pointer">
                    <div className="flex flex-col justify-between flex-1 h-full pr-3">
                      <div>
                        <h3 className="text-sm font-bold text-white line-clamp-1">{item.title}</h3>
                        <p className="text-xs text-[#626884] mt-1 line-clamp-2">{item.description}</p>
                      </div>
                      <p className="text-xs font-bold text-[#00c2e8] mt-3">KZT {Number(item.price).toLocaleString()}</p>
                    </div>

                    <div className="relative w-[100px] h-[100px] flex-shrink-0">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover rounded-xl" />

                      {quantity > 0 ? (
                        <div className="absolute top-0 right-0 bg-[#06242a] flex items-center gap-3 px-3 py-1 rounded-bl-2xl rounded-tr-xl text-white">
                          <button
                            onClick={(e) => { e.stopPropagation(); modifyCartItem(item.id, -1); }}
                            className="text-[#00c2e8] text-xl font-bold"
                          >
                            -
                          </button>
                          <span className="text-sm font-medium">{quantity}</span>
                          <button
                            onClick={(e) => { e.stopPropagation(); modifyCartItem(item.id, 1); }}
                            className="text-[#00c2e8] text-xl font-bold"
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={(e) => { e.stopPropagation(); addInlineItem(item); }}
                          className="absolute top-0 right-0 bg-gray-600/90 hover:bg-gray-500 transition-colors flex items-center justify-center w-10 h-8 rounded-bl-2xl rounded-tr-xl text-white text-xl font-bold"
                        >
                          +
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>


      {/* ITEM DETAIL MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-[#181a26] w-full max-w-[540px] rounded-2xl overflow-hidden relative border border-white/5">
            <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4 bg-black/40 text-white p-2 rounded-full z-10">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            </button>
            <div className="relative h-64 w-full">
              <img src={selectedProduct.image} alt={selectedProduct.title} className="w-full h-full object-cover" />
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
                <button onClick={updateOrder} className="flex-1 bg-[#00c2e8] text-[#111217] font-extrabold rounded-xl text-sm">
                  Update order &nbsp;KZT {(selectedProduct.price * detailQuantity).toLocaleString()}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RIGHT SIDE CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end">
          <div className="absolute inset-0" onClick={() => setIsCartOpen(false)} />
          <div className="relative w-full max-w-[440px] bg-[#181a26] h-full flex flex-col border-l border-white/5">
            <div className="p-5 border-b border-white/5 flex items-center justify-between">
              <h2 className="text-2xl font-black">Your order</h2>
              <button onClick={() => setIsCartOpen(false)} className="bg-[#222533] text-white p-2 rounded-full">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              <div className="space-y-3">
                {cart.map((entry) => (
                  <div key={entry.item.id} className="flex items-center justify-between bg-[#11131f] p-3 rounded-xl border border-white/5">
                    <div className="flex items-center gap-3">
                      <img src={entry.item.image} alt={entry.item.title} className="w-12 h-12 object-cover rounded-lg" />
                      <div>
                        <h4 className="text-sm font-bold text-white">{entry.item.title}</h4>
                        <p className="text-xs text-[#00c2e8] font-semibold">KZT {entry.item.price}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => modifyCartItem(entry.item.id, -1)} className="w-6 h-6 flex items-center justify-center bg-[#222533] text-white rounded">-</button>
                      <span className="bg-[#222533] px-3 py-1 rounded-md text-xs font-black">{entry.quantity}</span>
                      <button onClick={() => modifyCartItem(entry.item.id, 1)} className="w-6 h-6 flex items-center justify-center bg-[#00c2e8] text-white rounded">+</button>
                      <button onClick={() => modifyCartItem(entry.item.id, -entry.quantity)} className="w-6 h-6 flex items-center justify-center bg-red-600 text-white rounded">🗑</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between bg-[#11131f] p-4 rounded-xl border border-white/5">
              <div className="flex items-center gap-3">
                <span>🍴</span>
                <div>
                  <h4 className="text-xs font-bold text-white">Add cutlery <span className="text-gray-400">(+KZT 0)</span></h4>
                  <p className="text-[10px] text-gray-500">Request cutlery only if needed.</p>
                </div>
              </div>
              <button onClick={toggleCutlery} className={`w-7 h-7 rounded-full font-bold text-sm ${addCutlery ? 'bg-[#00c2e8] text-black' : 'bg-[#222533] text-[#00c2e8]'}`}>{addCutlery ? '✓' : '+'}</button>
            </div>
            <div className="p-5 border-t border-white/5 bg-[#141622]">
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setIsCheckoutStage(true);
                }}
                className="w-full py-4 bg-[#00c2e8] text-[#111217] font-black rounded-xl flex items-center justify-between px-4 text-sm"
              >
                <span className="bg-[#111217] text-[#00c2e8] w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black">
                  {totalItemsCount}
                </span>
                <span>Go to checkout</span>
                <span>KZT {cartSubtotal.toLocaleString()}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}