import React from 'react';
import { getProductsWithBadge } from '../data/products';
import ProductCard from '../components/product/ProductCard';

const NewArrivalsPage = () => {
    const newProducts = getProductsWithBadge('New');

    return (
        <div className="min-h-screen bg-cream">
            <div className="bg-gradient-to-r from-charcoal to-espresso text-white py-16 px-4 text-center">
                <div className="container mx-auto">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
                        New Arrivals
                    </h1>
                    <p className="text-white/90 text-lg">Discover our latest additions - {newProducts.length} products</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                {newProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {newProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <p className="text-xl text-text-secondary mb-4">No new products at the moment.</p>
                        <a href="/" className="btn-primary">
                            Continue Shopping
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NewArrivalsPage;
