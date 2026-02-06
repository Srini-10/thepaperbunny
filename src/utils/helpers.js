// Utility functions for The Paper Bunny

// Format price with currency
export const formatPrice = (price, currency = 'SGD') => {
    return `${currency} $${price.toFixed(2)}`;
};

// Calculate discount percentage
export const calculateDiscountPercentage = (originalPrice, salePrice) => {
    return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
};

// Calculate Club TPB points
export const calculatePoints = (purchaseAmount, isNewMember = false) => {
    const basePoints = Math.floor(purchaseAmount);
    const bonusPoints = isNewMember ? basePoints * 0.5 : 0;
    return basePoints + bonusPoints;
};

// Apply bundle discount
export const applySetDiscount = (items) => {
    const hasTopAndBottom = items.some(i => i.category === 'Tops') &&
        items.some(i => i.category === 'Bottoms');
    return hasTopAndBottom ? 0.10 : 0; // 10% off
};

// Calculate promotional threshold progress
export const calculateThresholdProgress = (cartTotal, threshold) => {
    const progress = (cartTotal / threshold) * 100;
    return Math.min(progress, 100);
};

// Get remaining amount for threshold
export const getRemainingForThreshold = (cartTotal, threshold) => {
    return Math.max(0, threshold - cartTotal);
};

// Filter products by criteria
export const filterProducts = (products, filters) => {
    return products.filter(product => {
        // Category filter
        if (filters.category && product.category !== filters.category) {
            return false;
        }

        // Subcategory filter
        if (filters.subcategory && product.subcategory !== filters.subcategory) {
            return false;
        }

        // Price range filter
        if (filters.priceMin !== undefined || filters.priceMax !== undefined) {
            const price = product.salePrice || product.price;
            if (filters.priceMin && price < filters.priceMin) return false;
            if (filters.priceMax && price > filters.priceMax) return false;
        }

        // Color filter
        if (filters.colors && filters.colors.length > 0) {
            const hasMatchingColor = product.colors.some(color =>
                filters.colors.includes(color.code)
            );
            if (!hasMatchingColor) return false;
        }

        // Personalization filter
        if (filters.personalization && !product.personalization?.available) {
            return false;
        }

        // Sustainability filter
        if (filters.sustainability) {
            if (filters.sustainability.recycled && !product.sustainability?.recycled) {
                return false;
            }
            if (filters.sustainability.carbonNeutral && !product.sustainability?.carbonNeutral) {
                return false;
            }
        }

        // Badge filter
        if (filters.badges && filters.badges.length > 0) {
            const hasBadge = filters.badges.some(badge => product.badges?.includes(badge));
            if (!hasBadge) return false;
        }

        // Search query
        if (filters.searchQuery) {
            const query = filters.searchQuery.toLowerCase();
            const searchableText = `${product.name} ${product.description} ${product.category}`.toLowerCase();
            if (!searchableText.includes(query)) return false;
        }

        return true;
    });
};

// Sort products
export const sortProducts = (products, sortBy) => {
    const sorted = [...products];

    switch (sortBy) {
        case 'price-low-high':
            return sorted.sort((a, b) => {
                const priceA = a.salePrice || a.price;
                const priceB = b.salePrice || b.price;
                return priceA - priceB;
            });

        case 'price-high-low':
            return sorted.sort((a, b) => {
                const priceA = a.salePrice || a.price;
                const priceB = b.salePrice || b.price;
                return priceB - priceA;
            });

        case 'newest':
            return sorted.sort((a, b) => {
                const isNewA = a.badges?.includes('New') ? 1 : 0;
                const isNewB = b.badges?.includes('New') ? 1 : 0;
                return isNewB - isNewA;
            });

        case 'popular':
            return sorted.sort((a, b) => {
                const isBestsellerA = a.badges?.includes('Bestseller') ? 1 : 0;
                const isBestsellerB = b.badges?.includes('Bestseller') ? 1 : 0;
                return isBestsellerB - isBestsellerA;
            });

        case 'sale':
            return sorted.sort((a, b) => {
                const isSaleA = a.salePrice ? 1 : 0;
                const isSaleB = b.salePrice ? 1 : 0;
                return isSaleB - isSaleA;
            });

        default:
            return sorted;
    }
};

// Match gift criteria
export const matchGiftCriteria = (product, criteria) => {
    const price = product.salePrice || product.price;

    // Price range match
    if (criteria.priceRange) {
        if (price < criteria.priceRange.min || price > criteria.priceRange.max) {
            return false;
        }
    }

    // Recipient match (simplified - in real app would have more sophisticated matching)
    if (criteria.recipient) {
        // This would typically use product tags or metadata
        // For now, basic category matching
    }

    // Interest match
    if (criteria.interest) {
        if (criteria.interest === 'globetrotters' && !product.collections?.includes('Travel Edit')) {
            return false;
        }
        if (criteria.interest === 'eco-warriors' && !product.badges?.includes('Eco-Friendly')) {
            return false;
        }
    }

    return true;
};

// Calculate cart subtotal
export const calculateSubtotal = (items) => {
    return items.reduce((total, item) => {
        const price = item.salePrice || item.price;
        const personalizationCost = item.personalizationData?.price || 0;
        return total + ((price + personalizationCost) * item.quantity);
    }, 0);
};

// Calculate eco impact
export const calculateEcoImpact = (items) => {
    const ecoItems = items.filter(item => item.sustainability?.recycled || item.sustainability?.carbonNeutral);

    return {
        treesPlanted: Math.floor(ecoItems.length * 0.5), // 0.5 trees per eco item
        plasticSaved: ecoItems.length * 250, // 250g plastic per eco item
        carbonOffset: ecoItems.length * 2, // 2kg CO2 per eco item
    };
};

// Generate unique ID
export const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
