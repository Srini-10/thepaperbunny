import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Cart store using Zustand for better performance than Context API
export const useCartStore = create(
    persist(
        (set, get) => ({
            items: [],
            isOpen: false,
            giftWrap: false,
            giftWrapPrice: 5.00,

            // Add item to cart
            addItem: (product, options = {}) => {
                const {
                    colorIndex = 0,
                    quantity = 1,
                    personalizationData = null
                } = options;

                const cartItem = {
                    id: `${product.id}-${colorIndex}-${Date.now()}`,
                    productId: product.id,
                    name: product.name,
                    price: product.price,
                    salePrice: product.salePrice,
                    color: product.colors[colorIndex],
                    image: product.colors[colorIndex].images[0],
                    quantity,
                    personalizationData,
                    category: product.category,
                    sustainability: product.sustainability
                };

                set((state) => ({
                    items: [...state.items, cartItem],
                    isOpen: true
                }));
            },

            // Remove item from cart
            removeItem: (itemId) => {
                set((state) => ({
                    items: state.items.filter(item => item.id !== itemId)
                }));
            },

            // Update item quantity
            updateQuantity: (itemId, quantity) => {
                if (quantity <= 0) {
                    get().removeItem(itemId);
                    return;
                }

                set((state) => ({
                    items: state.items.map(item =>
                        item.id === itemId ? { ...item, quantity } : item
                    )
                }));
            },

            // Toggle cart drawer
            toggleCart: () => {
                set((state) => ({ isOpen: !state.isOpen }));
            },

            // Open cart
            openCart: () => {
                set({ isOpen: true });
            },

            // Close cart
            closeCart: () => {
                set({ isOpen: false });
            },

            // Toggle gift wrap
            toggleGiftWrap: () => {
                set((state) => ({ giftWrap: !state.giftWrap }));
            },

            // Get cart totals
            getCartTotals: () => {
                const state = get();
                const subtotal = state.items.reduce((total, item) => {
                    const price = item.salePrice || item.price;
                    const personalizationCost = item.personalizationData?.price || 0;
                    return total + ((price + personalizationCost) * item.quantity);
                }, 0);

                const giftWrapCost = state.giftWrap ? state.giftWrapPrice : 0;
                const freeShippingThreshold = 60;
                const shippingCost = subtotal >= freeShippingThreshold ? 0 : 5;
                const total = subtotal + giftWrapCost + shippingCost;

                return {
                    subtotal,
                    giftWrapCost,
                    shippingCost,
                    total,
                    itemCount: state.items.reduce((count, item) => count + item.quantity, 0),
                    freeShippingThreshold,
                    remainingForFreeShipping: Math.max(0, freeShippingThreshold - subtotal)
                };
            },

            // Clear cart
            clearCart: () => {
                set({ items: [], giftWrap: false });
            }
        }),
        {
            name: 'tpb-cart-storage',
            partialize: (state) => ({ items: state.items, giftWrap: state.giftWrap })
        }
    )
);

// Wishlist store
export const useWishlistStore = create(
    persist(
        (set, get) => ({
            items: [],

            // Add to wishlist
            addToWishlist: (product) => {
                const exists = get().items.some(item => item.id === product.id);
                if (exists) return;

                set((state) => ({
                    items: [...state.items, {
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        salePrice: product.salePrice,
                        image: product.colors[0].images[0],
                        addedAt: new Date().toISOString()
                    }]
                }));
            },

            // Remove from wishlist
            removeFromWishlist: (productId) => {
                set((state) => ({
                    items: state.items.filter(item => item.id !== productId)
                }));
            },

            // Toggle wishlist item
            toggleWishlist: (product) => {
                const exists = get().items.some(item => item.id === product.id);
                if (exists) {
                    get().removeFromWishlist(product.id);
                } else {
                    get().addToWishlist(product);
                }
            },

            // Check if in wishlist
            isInWishlist: (productId) => {
                return get().items.some(item => item.id === productId);
            }
        }),
        {
            name: 'tpb-wishlist-storage'
        }
    )
);
