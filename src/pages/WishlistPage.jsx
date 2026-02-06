import React from 'react';
import { useWishlistStore } from '../store/store';
import { Heart, ShoppingBag } from 'lucide-react';
import { formatPrice } from '../utils/helpers';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const WishlistPage = () => {
    const { items, removeFromWishlist } = useWishlistStore();

    return (
        <div className="min-h-screen bg-cream">
            <div className="bg-white shadow-soft">
                <div className="container mx-auto px-4 py-8">
                    <h1 className="text-3xl lg:text-4xl font-heading font-bold text-navy mb-2">
                        ❤️ My Wishlist
                    </h1>
                    <p className="text-text-secondary">
                        {items.length} {items.length === 1 ? 'item' : 'items'} saved
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                {items.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {items.map((item) => (
                            <div key={item.id} className="card overflow-hidden">
                                <Link to={`/product/${item.id}`}>
                                    <div className="aspect-square bg-cream-light overflow-hidden">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                        />
                                    </div>
                                </Link>

                                <div className="p-4">
                                    <Link to={`/product/${item.id}`}>
                                        <h3 className="font-heading font-semibold text-navy mb-2 hover:text-sage transition-colors">
                                            {item.name}
                                        </h3>
                                    </Link>

                                    <div className="flex items-center gap-2 mb-4">
                                        <span className="font-semibold text-navy">
                                            {formatPrice(item.salePrice || item.price)}
                                        </span>
                                        {item.salePrice && (
                                            <span className="text-sm text-text-secondary line-through">
                                                {formatPrice(item.price)}
                                            </span>
                                        )}
                                    </div>

                                    <div className="flex gap-2">
                                        <Link
                                            to={`/product/${item.id}`}
                                            className="flex-1 btn-primary text-center text-sm py-2"
                                        >
                                            View Details
                                        </Link>
                                        <button
                                            onClick={() => {
                                                removeFromWishlist(item.id);
                                                toast.success('Removed from wishlist');
                                            }}
                                            className="p-2 border-2 border-red-500 text-red-500 rounded-button hover:bg-red-50"
                                        >
                                            <Heart className="w-5 h-5 fill-current" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <Heart className="w-16 h-16 text-text-secondary mx-auto mb-4" />
                        <h2 className="text-2xl font-heading font-bold text-navy mb-2">Your wishlist is empty</h2>
                        <p className="text-text-secondary mb-6">Save your favorite items here!</p>
                        <Link to="/" className="btn-primary">
                            <ShoppingBag className="w-5 h-5" />
                            Start Shopping
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WishlistPage;
