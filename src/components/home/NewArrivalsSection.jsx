import React from 'react';
import { getProductsWithBadge } from '../../data/products';
import ProductCard from '../product/ProductCard';

const NewArrivalsSection = () => {
    const newProducts = getProductsWithBadge('New').slice(0, 4);

    return (
        <section className="py-16 bg-cream">
            <div className="container mx-auto px-4">
                <div className="text-center mb-10">
                    <h2 className="text-3xl lg:text-4xl font-heading font-bold text-navy mb-3">
                        New Arrivals
                    </h2>
                    <p className="text-text-secondary max-w-2xl mx-auto">
                        Fresh finds just for you. Discover our latest additions.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {newProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                <div className="text-center mt-8">
                    <a href="/new" className="btn-outline">
                        View All New Arrivals
                    </a>
                </div>
            </div>
        </section>
    );
};

export default NewArrivalsSection;
