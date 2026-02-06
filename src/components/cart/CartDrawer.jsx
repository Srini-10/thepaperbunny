import React from 'react';
import { X, Minus, Plus, ShoppingBag, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../../store/store';
import { formatPrice, calculateEcoImpact } from '../../utils/helpers';
import Button from '../ui/Button';

const CartDrawer = () => {
    const { items, isOpen, closeCart, removeItem, updateQuantity, giftWrap, toggleGiftWrap, getCartTotals } = useCartStore();
    const totals = getCartTotals();
    const ecoImpact = calculateEcoImpact(items);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeCart}
                        className="fixed inset-0 bg-black/50 z-50"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 30 }}
                        className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-soft-lg z-50 flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-border">
                            <h2 className="text-2xl font-heading font-bold text-navy flex items-center gap-2">
                                <ShoppingBag className="w-6 h-6" />
                                Your Cart ({totals.itemCount})
                            </h2>
                            <button onClick={closeCart} className="p-2 hover:bg-cream rounded-button">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex-1 overflow-y-auto p-6">
                            {items.length === 0 ? (
                                <div className="text-center py-12">
                                    <ShoppingBag className="w-16 h-16 text-text-secondary mx-auto mb-4" />
                                    <p className="text-text-secondary">Your cart is empty</p>
                                    <Button onClick={closeCart} variant="primary" className="mt-4">
                                        Continue Shopping
                                    </Button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {items.map((item) => (
                                        <div key={item.id} className="flex gap-4 p-4 bg-cream rounded-card">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-20 h-20 object-cover rounded-button"
                                            />

                                            <div className="flex-1">
                                                <h3 className="font-heading font-semibold text-navy mb-1">{item.name}</h3>
                                                <p className="text-sm text-text-secondary mb-1">
                                                    Color: {item.color.name}
                                                </p>
                                                {item.personalizationData && (
                                                    <p className="text-xs text-forest mb-1">
                                                        Personalized: "{item.personalizationData.text}"
                                                    </p>
                                                )}
                                                <p className="font-semibold text-navy">
                                                    {formatPrice(item.salePrice || item.price)}
                                                </p>

                                                {/* Quantity Controls */}
                                                <div className="flex items-center gap-2 mt-2">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="p-1 bg-white rounded hover:bg-sage hover:text-white transition-colors"
                                                    >
                                                        <Minus className="w-4 h-4" />
                                                    </button>
                                                    <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="p-1 bg-white rounded hover:bg-sage hover:text-white transition-colors"
                                                    >
                                                        <Plus className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>

                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="text-red-500 hover:text-red-700 text-sm"
                                            >
                                                <X className="w-5 h-5" />
                                            </button>
                                        </div>
                                    ))}

                                    {/* Promotional Threshold */}
                                    {totals.remainingForFreeShipping > 0 && (
                                        <div className="bg-sage/10 border border-sage rounded-card p-4">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-sm font-medium text-navy">
                                                    {formatPrice(totals.remainingForFreeShipping)} away from free shipping
                                                </span>
                                                <span className="text-sm text-success font-semibold">
                                                    {Math.round((totals.subtotal / totals.freeShippingThreshold) * 100)}%
                                                </span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2">
                                                <div
                                                    className="bg-success h-2 rounded-full transition-all"
                                                    style={{ width: `${Math.min((totals.subtotal / totals.freeShippingThreshold) * 100, 100)}%` }}
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {/* Gift Wrap Option */}
                                    <label className="flex items-center gap-3 p-4 bg-white rounded-card cursor-pointer hover:bg-ivory transition-colors">
                                        <input
                                            type="checkbox"
                                            checked={giftWrap}
                                            onChange={toggleGiftWrap}
                                            className="w-5 h-5 text-forest rounded"
                                        />
                                        <span className="flex-1">
                                            <span className="font-medium text-charcoal block">Add Gift Wrapping</span>
                                            <span className="text-sm text-text-secondary">+ {formatPrice(5.00)}</span>
                                        </span>
                                    </label>

                                    {/* Eco Impact */}
                                    {ecoImpact.treesPlanted > 0 && (
                                        <div className="bg-forest/10 border border-forest rounded-card p-4">
                                            <div className="flex items-center gap-2 mb-2">
                                                <Leaf className="w-5 h-5 text-forest" />
                                                <span className="font-medium text-charcoal">Your Eco Impact</span>
                                            </div>
                                            <p className="text-sm text-text-secondary">
                                                {ecoImpact.treesPlanted} tree{ecoImpact.treesPlanted > 1 ? 's' : ''} planted •
                                                {ecoImpact.plasticSaved}g plastic saved
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className="border-t border-border p-6 space-y-4">
                                {/* Totals */}
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-text-secondary">Subtotal</span>
                                        <span className="font-medium">{formatPrice(totals.subtotal)}</span>
                                    </div>
                                    {giftWrap && (
                                        <div className="flex justify-between text-sm">
                                            <span className="text-text-secondary">Gift Wrap</span>
                                            <span className="font-medium">{formatPrice(totals.giftWrapCost)}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between text-sm">
                                        <span className="text-text-secondary">Shipping</span>
                                        <span className="font-medium">
                                            {totals.shippingCost === 0 ? 'FREE' : formatPrice(totals.shippingCost)}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-lg font-bold border-t border-border pt-2">
                                        <span className="text-navy">Total</span>
                                        <span className="text-navy">{formatPrice(totals.total)}</span>
                                    </div>
                                </div>

                                {/* Checkout Button */}
                                <Button variant="primary" size="lg" className="w-full">
                                    Proceed to Checkout
                                </Button>

                                <button onClick={closeCart} className="w-full text-center text-sm text-text-secondary hover:text-navy">
                                    Continue Shopping
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
