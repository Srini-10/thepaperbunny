// Collection data for themed showcases
export const collections = [
    {
        id: 1,
        name: "Lunar New Year",
        slug: "lunar-new-year",
        description: "Celebrate with red and gold accents. Shop our curated selection of festive gifts.",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80",
        startDate: "2025-01-15",
        endDate: "2025-02-15",
        promotion: "Free red packets with purchase over $80",
        featured: true
    },
    {
        id: 2,
        name: "Travel Edit",
        slug: "travel-edit",
        description: "Essentials for your next adventure. Pack smart, travel light.",
        image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=80",
        featured: true
    },
    {
        id: 3,
        name: "Bestsellers",
        slug: "bestsellers",
        description: "Our most-loved products, handpicked by the TPB community.",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80",
        featured: true
    },
    {
        id: 4,
        name: "Sustainability",
        slug: "sustainability",
        description: "Eco-conscious choices for a better tomorrow. Shop our sustainable collection.",
        image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1200&q=80",
        badge: "Eco-Friendly",
        featured: true
    },
    {
        id: 5,
        name: "New Arrivals",
        slug: "new-arrivals",
        description: "Fresh finds just for you. Discover our latest additions.",
        image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200&q=80",
        featured: true
    },
    {
        id: 6,
        name: "Gifts",
        slug: "gifts",
        description: "Thoughtful presents for every occasion and everyone you care about.",
        image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=1200&q=80",
        featured: false
    },
    {
        id: 7,
        name: "Gifts Under $50",
        slug: "gifts-under-50",
        description: "Meaningful gifts that won't break the bank.",
        image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=1200&q=80",
        featured: false
    },
    {
        id: 8,
        name: "Kids",
        slug: "kids",
        description: "Fun and educational items for little ones.",
        image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=1200&q=80",
        featured: false
    },
    {
        id: 9,
        name: "Sale",
        slug: "sale",
        description: "Limited-time offers on selected favorites.",
        image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&q=80",
        badge: "Sale",
        featured: false
    }
];

export const getCollectionBySlug = (slug) => {
    return collections.find(c => c.slug === slug);
};

export const getFeaturedCollections = () => {
    return collections.filter(c => c.featured);
};
