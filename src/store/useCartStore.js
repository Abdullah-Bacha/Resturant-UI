import { create } from "zustand";

export const useCartStore = create((set, get) => ({
  cart: [],
  selectedProduct: null,
  detailQuantity: 1,
  isCartOpen: false,
  isCheckoutStage: false,
  addCutlery: false,

  setSelectedProduct: (product) => {
    if (!product) {
      set({ selectedProduct: null, detailQuantity: 1 });
      return;
    }
    const existing = get().cart.find((c) => c.item.id === product.id);
    set({
      selectedProduct: product,
      detailQuantity: existing ? existing.quantity : 1,
    });
  },

  setDetailQuantity: (qty) => set({ detailQuantity: qty }),
  setIsCartOpen: (isOpen) => set({ isCartOpen: isOpen }),
  setIsCheckoutStage: (isStage) => set({ isCheckoutStage: isStage }),
  toggleCutlery: () => set((state) => ({ addCutlery: !state.addCutlery })),

  // NEW: Directly add items without opening the modal
  addInlineItem: (item) => set((state) => {
    const existing = state.cart.find((c) => c.item.id === item.id);
    if (existing) {
      return {
        cart: state.cart.map((c) =>
          c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        ),
      };
    }
    return { cart: [...state.cart, { item, quantity: 1 }] };
  }),

  updateOrder: () => {
    const { selectedProduct, detailQuantity, cart } = get();
    if (!selectedProduct) return;

    if (detailQuantity === 0) {
      set({
        cart: cart.filter((c) => c.item.id !== selectedProduct.id),
        selectedProduct: null,
      });
    } else {
      const existing = cart.find((c) => c.item.id === selectedProduct.id);
      if (existing) {
        set({
          cart: cart.map((c) =>
            c.item.id === selectedProduct.id ? { ...c, quantity: detailQuantity } : c
          ),
          selectedProduct: null,
        });
      } else {
        set({
          cart: [...cart, { item: selectedProduct, quantity: detailQuantity }],
          selectedProduct: null,
        });
      }
    }
  },

  // FIXED: Handles both + and - from inline buttons (auto-removes when < 1)
  modifyCartItem: (id, delta) => set(state => {
    const updatedCart = state.cart.map(c => {
      if (c.item.id === id) {
        return { ...c, quantity: c.quantity + delta };
      }
      return c;
    }).filter(c => c.quantity > 0); 
    return { cart: updatedCart };
  }),

  removeFromCart: (id) => set(state => ({ cart: state.cart.filter(c => c.item.id !== id) })),
  getCartSubtotal: () => get().cart.reduce((acc, curr) => acc + curr.item.price * curr.quantity, 0),
  getTotalItems: () => get().cart.reduce((sum, c) => sum + c.quantity, 0),
}));