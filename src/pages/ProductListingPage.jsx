import React, { useState, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { filterProducts, sortProducts } from '../utils/helpers';
import ProductCard from '../components/product/ProductCard';
import { SlidersHorizontal } from 'lucide-react';

const ProductListingPage = () => {
    const { category, subcategory } = useParams();
    const [searchParams] = useSearchParams();
    const [sortBy, setSortBy] = useState('newest');
    const [showFilters, setShowFilters] = useState(false);

    // Get category info
    const categoryInfo = categories.find(c => c.slug === category);

    // Filter products
    const filteredProducts = useMemo(() => {
        let filtered = products;

        if (category) {
            filtered = filtered.filter(p => p.category.toLowerCase().replace(/\s+&\s+/g, '-').replace(/\s+/g, '-') === category);
        }

        if (subcategory) {
            filtered = filtered.filter(p =>
                p.subcategory?.toLowerCase().replace(/\s+/g, '-') === subcategory
            );
        }

        return sortProducts(filtered, sortBy);
    }, [category, subcategory, sortBy]);

    const pageTitle = subcategory
        ? subcategory.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
        : categoryInfo?.name || 'All Products';

    return (
        <div className="min-h-screen bg-cream">
            {/* Header */}
            <div className="bg-white shadow-soft">
                <div className="container mx-auto px-4 py-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl lg:text-4xl font-heading font-bold text-navy mb-2">
                                {categoryInfo?.icon} {pageTitle}
                            </h1>
                            <p className="text-text-secondary">
                                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
                            </p>
                        </div>

                        {/* Sort */}
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="lg:hidden btn-outline flex items-center gap-2"
                            >
                                <SlidersHorizontal className="w-4 h-4" />
                                Filters
                            </button>

                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="input-field w-auto"
                            >
                                <option value="newest">Newest</option>
                                <option value="popular">Popular</option>
                                <option value="price-low-high">Price: Low to High</option>
                                <option value="price-high-low">Price: High to Low</option>
                                <option value="sale">On Sale</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Products Grid */}
            <div className="container mx-auto px-4 py-8">
                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <p className="text-xl text-text-secondary mb-4">No products found in this category.</p>
                        <a href="/" className="btn-primary">
                            Continue Shopping
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductListingPage;
