import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const useStore = create(
  persist(
    (set) => ({
      // Cart State
      cartItems: [],
      isCartOpen: false,

      // User State
      user: null, // or load from a different persistent storage like session storage

      // Order State
      orderDetails: null,

      // Loading State
      isLoading: false,

      // --- ACTIONS ---

      // Loading Actions
      startLoading: () => set({ isLoading: true }),
      stopLoading: () => set({ isLoading: false }),

      // Cart Actions
      addToCart: (item) => set((state) => {
        const existingItem = state.cartItems.find((i) => i.id === item.id);
        if (existingItem) {
          return {
            cartItems: state.cartItems.map((i) =>
              i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
          };
        }
        return { cartItems: [...state.cartItems, { ...item, quantity: 1 }] };
      }),
      removeFromCart: (itemId) => set((state) => ({
        cartItems: state.cartItems.filter((i) => i.id !== itemId),
      })),
      updateQuantity: (itemId, delta) => set((state) => ({
        cartItems: state.cartItems
          .map((item) =>
            item.id === itemId
              ? { ...item, quantity: Math.max(0, item.quantity + delta) }
              : item
          )
          .filter((item) => item.quantity > 0),
      })),
      toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),

      // User Actions
      login: (userData) => set({ user: userData }),
      logout: () => set({ user: null }),

      // Order Actions
      placeOrder: (details) => set({ orderDetails: details, cartItems: [] }),
    }),
    {
      name: 'food-truck-storage', // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
      partialize: (state) => ({ cartItems: state.cartItems }), // only persist the cart
    }
  )
);

export default useStore;
