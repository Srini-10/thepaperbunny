import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ShoppingCart, Heart, Search, User } from 'lucide-react';
import { useCartStore, useWishlistStore } from '../../store/store';
import { categories } from '../../data/categories';
import { motion, AnimatePresence } from 'framer-motion';

const NavigationBar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [hoveredCategory, setHoveredCategory] = useState(null);

    const { items: cartItems, openCart } = useCartStore();
    const { items: wishlistItems } = useWishlistStore();

    const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);
    const wishlistCount = wishlistItems.length;

    return (
        <>
            {/* Clean Modern Navigation - Myntra Style */}
            <nav className="bg-white border-b border-light-border sticky top-0 z-50">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between h-16">
                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="lg:hidden p-2 hover:bg-light-gray rounded transition-all"
                        >
                            {isMobileMenuOpen ? <X className="w-5 h-5 text-dark" /> : <Menu className="w-5 h-5 text-dark" />}
                        </button>

                        {/* Logo - Clean & Modern */}
                        <Link to="/" className="text-xl lg:text-2xl font-bold text-dark">
                            The Paper Bunny
                        </Link>

                        {/* Desktop Navigation - Clean Links */}
                        <div className="hidden lg:flex items-center space-x-6">
                            <Link to="/new" className="text-sm font-semibold text-dark hover:text-primary transition-colors uppercase tracking-wide">
                                New
                            </Link>

                            {categories.slice(0, 5).map((category) => (
                                <div
                                    key={category.slug}
                                    className="relative"
                                    onMouseEnter={() => setHoveredCategory(category.slug)}
                                    onMouseLeave={() => setHoveredCategory(null)}
                                >
                                    <Link
                                        to={`/${category.slug}`}
                                        className="text-sm font-semibold text-dark hover:text-primary transition-colors uppercase tracking-wide"
                                    >
                                        {category.name}
                                    </Link>

                                    {/* Mega Menu - Clean White Dropdown */}
                                    <AnimatePresence>
                                        {hoveredCategory === category.slug && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 10 }}
                                                transition={{ duration: 0.2 }}
                                                className="absolute top-full left-0 mt-2 bg-white shadow-hover rounded border border-light-border p-4 min-w-[200px]"
                                            >
                                                {category.subcategories.map((sub) => (
                                                    <Link
                                                        key={sub}
                                                        to={`/${category.slug}/${sub.toLowerCase().replace(/\\s+/g, '-')}`}
                                                        className="block px-3 py-2 text-sm text-text-secondary hover:text-dark hover:bg-light-gray rounded transition-all"
                                                    >
                                                        {sub}
                                                    </Link>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}

                            <Link to="/gifts" className="text-sm font-semibold text-dark hover:text-primary transition-colors uppercase tracking-wide">
                                Gifts
                            </Link>
                            <Link to="/sale" className="text-sm font-bold text-primary hover:text-primary-dark transition-colors uppercase tracking-wide">
                                Sale
                            </Link>
                        </div>

                        {/* Right Icons - Clean & Minimal */}
                        <div className="flex items-center gap-4">
                            <button className="p-2 hover:bg-light-gray rounded transition-all hidden lg:block">
                                <Search className="w-5 h-5 text-dark" />
                            </button>

                            <Link to="/profile" className="p-2 hover:bg-light-gray rounded transition-all hidden lg:block">
                                <User className="w-5 h-5 text-dark" />
                            </Link>

                            <Link to="/wishlist" className="p-2 hover:bg-light-gray rounded transition-all relative">
                                <Heart className="w-5 h-5 text-dark" />
                                {wishlistCount > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-primary text-white text-xs min-w-[18px] h-[18px] rounded-full flex items-center justify-center font-semibold px-1">
                                        {wishlistCount}
                                    </span>
                                )}
                            </Link>

                            <button onClick={openCart} className="p-2 hover:bg-light-gray rounded transition-all relative">
                                <ShoppingCart className="w-5 h-5 text-dark" />
                                {cartCount > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-primary text-white text-xs min-w-[18px] h-[18px] rounded-full flex items-center justify-center font-semibold px-1">
                                        {cartCount}
                                    </span>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ x: -300 }}
                        animate={{ x: 0 }}
                        exit={{ x: -300 }}
                        transition={{ type: 'tween' }}
                        className="fixed inset-0 bg-white z-50 lg:hidden overflow-y-auto"
                    >
                        <div className="p-4">
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-xl font-bold text-dark">Menu</h2>
                                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
                                    <X className="w-6 h-6 text-dark" />
                                </button>
                            </div>

                            <div className="space-y-4">
                                <Link
                                    to="/new"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="block text-base font-semibold text-dark hover:text-primary uppercase tracking-wide"
                                >
                                    New Arrivals
                                </Link>

                                {categories.map((category) => (
                                    <div key={category.slug} className="space-y-2">
                                        <Link
                                            to={`/${category.slug}`}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="block text-base font-semibold text-dark uppercase tracking-wide"
                                        >
                                            {category.name}
                                        </Link>
                                        <div className="pl-4 space-y-1">
                                            {category.subcategories.map((sub) => (
                                                <Link
                                                    key={sub}
                                                    to={`/${category.slug}/${sub.toLowerCase().replace(/\\s+/g, '-')}`}
                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                    className="block text-sm text-text-secondary hover:text-dark"
                                                >
                                                    {sub}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                ))}

                                <Link
                                    to="/sale"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="block text-base font-bold text-primary uppercase tracking-wide"
                                >
                                    Sale
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default NavigationBar;
