// Gift categories for the gift finder
export const giftCategories = {
    byRecipient: [
        { id: 'for-her', label: 'For Her', description: 'Perfect gifts for the special woman in your life' },
        { id: 'for-him', label: 'For Him', description: 'Thoughtful presents for men' },
        { id: 'for-kids', label: 'For Kids', description: 'Fun and educational gifts for children' },
        { id: 'for-pawrents', label: 'For Paw-rents', description: 'Gifts for pet lovers' }
    ],
    byOccasion: [
        { id: 'birthday', label: 'Birthday' },
        { id: 'anniversary', label: 'Anniversary' },
        { id: 'graduation', label: 'Graduation' },
        { id: 'housewarming', label: 'Housewarming' },
        { id: 'thank-you', label: 'Thank You' },
        { id: 'just-because', label: 'Just Because' }
    ],
    byPrice: [
        { id: 'under-30', label: 'Under $30', min: 0, max: 30 },
        { id: 'under-50', label: 'Under $50', min: 0, max: 50 },
        { id: 'under-100', label: 'Under $100', min: 0, max: 100 },
        { id: 'luxury', label: '$100+', min: 100, max: Infinity }
    ],
    byInterest: [
        { id: 'globetrotters', label: 'Globetrotters', description: 'For travel enthusiasts' },
        { id: 'outdoor-explorers', label: 'Outdoor Explorers', description: 'For nature lovers' },
        { id: 'homeowners', label: 'Homeowners', description: 'For those who love their space' },
        { id: 'work-besties', label: 'Work Besties', description: 'Professional gifts for colleagues' },
        { id: 'eco-warriors', label: 'Eco Warriors', description: 'Sustainable gift options' }
    ]
};

// Category structure for navigation
export const categories = [
    {
        name: 'Bags',
        slug: 'bags',
        subcategories: ['Tote Bags', 'Backpacks', 'Crossbody', 'Pouches']
    },
    {
        name: 'Wear',
        slug: 'wear',
        subcategories: ['T-Shirts', 'Caps', 'Hoodies', 'Accessories']
    },
    {
        name: 'Accessories',
        slug: 'accessories',
        subcategories: ['Travel', 'Tech', 'Jewelry', 'Wallets']
    },
    {
        name: 'Lifestyle',
        slug: 'lifestyle',
        subcategories: ['Travel', 'Outdoor', 'Tech']
    },
    {
        name: 'Home & Wellness',
        slug: 'home-wellness',
        subcategories: ['Candles', 'Drinkware', 'Fitness', 'Decor']
    },
    {
        name: 'Kids',
        slug: 'kids',
        subcategories: ['Books', 'Toys', 'Clothing', 'Accessories']
    },
    {
        name: 'Desk & Stationery',
        slug: 'desk-stationery',
        subcategories: ['Notebooks', 'Pens', 'Organization', 'Planners']
    },
    {
        name: 'Gifts',
        slug: 'gifts',
        subcategories: ['Gift Sets', 'By Price', 'By Occasion', 'Gift Cards']
    }
];
