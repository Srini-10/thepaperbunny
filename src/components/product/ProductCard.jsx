import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { useCartStore, useWishlistStore } from '../../store/store';
import { formatPrice, calculateDiscountPercentage } from '../../utils/helpers';

const ProductCard = ({ product }) => {
    const [selectedColorIndex, setSelectedColorIndex] = useState(0);

    const { addItem } = useCartStore();
    const { toggleWishlist, isInWishlist } = useWishlistStore();

    const currentColor = product.colors[selectedColorIndex];
    const displayPrice = product.salePrice || product.price;
    const inWishlist = isInWishlist(product.id);
    const discountPercentage = product.salePrice ? calculateDiscountPercentage(product.price, product.salePrice) : null;

    const handleAddToCart = (e) => {
        e.preventDefault();
        addItem(product, { colorIndex: selectedColorIndex });
        toast.success('Added to cart');
    };

    const handleToggleWishlist = (e) => {
        e.preventDefault();
        toggleWishlist(product);
    };

    return (
        <Link
            to={`/product/${product.id}`}
            className="block group"
        >
            <div className="bg-white relative">
                {/* Image Container - Clean Myntra Style */}
                <div className="relative aspect-[3/4] bg-light-gray overflow-hidden mb-3">
                    <img
                        src={currentColor.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Wishlist Heart - Top Right */}
                    <button
                        onClick={handleToggleWishlist}
                        className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-sm hover:scale-110 transition-transform z-10"
                    >
                        <Heart
                            className={`w-4 h-4 ${inWishlist ? 'fill-primary text-primary' : 'text-text-secondary'}`}
                        />
                    </button>

                    {/* Discount Badge - Top Left */}
                    {discountPercentage && (
                        <div className="absolute top-2 left-2 bg-primary text-white text-xs font-semibold px-2 py-1 rounded-sm">
                            {discountPercentage}% OFF
                        </div>
                    )}

                    {/* Stock Indicator */}
                    {!product.inStock && (
                        <div className="absolute inset-0 bg-white/90 flex items-center justify-center">
                            <span className="text-text-secondary font-semibold">OUT OF STOCK</span>
                        </div>
                    )}
                </div>

                {/* Product Info - Clean & Minimal */}
                <div className="px-1">
                    {/* Brand */}
                    <h3 className="text-dark text-sm font-semibold mb-1 truncate">
                        {product.brand || 'The Paper Bunny'}
                    </h3>

                    {/* Product Name */}
                    <p className="text-text-secondary text-sm mb-2 truncate">
                        {product.name}
                    </p>

                    {/* Price Row */}
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-dark text-sm font-semibold">
                            {formatPrice(displayPrice)}
                        </span>
                        {product.salePrice && (
                            <>
                                <span className="text-text-light text-xs line-through">
                                    {formatPrice(product.price)}
                                </span>
                                <span className="text-primary text-xs font-semibold">
                                    ({discountPercentage}% OFF)
                                </span>
                            </>
                        )}
                    </div>

                    {/* Color Swatches - Myntra Style */}
                    {product.colors?.length > 1 && (
                        <div className="flex gap-1.5 mb-2">
                            {product.colors.slice(0, 5).map((color, index) => (
                                <button
                                    key={index}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setSelectedColorIndex(index);
                                    }}
                                    className={`w-5 h-5 rounded-full border-2 transition-all ${selectedColorIndex === index
                                            ? 'border-dark scale-110'
                                            : 'border-light-border hover:border-text-secondary'
                                        }`}
                                    style={{ backgroundColor: color.hex }}
                                    title={color.name}
                                />
                            ))}
                            {product.colors.length > 5 && (
                                <span className="text-xs text-text-light self-center">
                                    +{product.colors.length - 5}
                                </span>
                            )}
                        </div>
                    )}

                    {/* Feature Tags - Bottom */}
                    {(product.isPersonalizable || product.isEcoFriendly) && (
                        <div className="flex gap-2 text-xs">
                            {product.isPersonalizable && (
                                <span className="text-secondary">Personalizable</span>
                            )}
                            {product.isEcoFriendly && (
                                <span className="text-secondary">Eco-Friendly</span>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
