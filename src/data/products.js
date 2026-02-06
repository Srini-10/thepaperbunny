// Dummy product data for The Paper Bunny
export const products = [
    {
        id: 1,
        name: "Puffer Shopper",
        category: "Bags",
        subcategory: "Tote Bags",
        description: "Lightweight puffer tote with multiple pockets. Perfect for everyday use and travel. Features water-resistant coating and eco-friendly materials.",
        price: 89.00,
        salePrice: 80.00,
        currency: "SGD",
        colors: [
            {
                name: "Rich Cappuccino",
                code: "#8B7355",
                images: [
                    "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80",
                    "https://images.unsplash.com/photo-1548036328-c9fa1d777652?w=800&q=80"
                ],
                inStock: true
            },
            {
                name: "Willow",
                code: "#A8B5A0",
                images: [
                    "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80",
                    "https://images.unsplash.com/photo-1564422170194-896b89110ef8?w=800&q=80"
                ],
                inStock: true
            }
        ],
        materials: ["100% Recycled Nylon", "Water-resistant coating"],
        dimensions: { length: 40, width: 15, height: 35, unit: "cm" },
        weight: 250,
        features: ["Interior pockets", "Adjustable straps", "Eco-friendly"],
        personalization: {
            available: true,
            options: ["Embroidery"],
            maxCharacters: 12,
            price: 10.00,
            fonts: ["Classic", "Modern", "Script"]
        },
        sustainability: {
            recycled: true,
            carbonNeutral: false,
            message: "Made from 100% recycled materials"
        },
        badges: ["New", "Sale", "Eco-Friendly"],
        inStock: true,
        relatedProducts: [2, 5, 8],
        collections: ["Travel Edit", "Bestsellers"]
    },
    {
        id: 2,
        name: "Classic Cap",
        category: "Wear",
        subcategory: "Caps",
        description: "Comfortable cotton cap with embroidered details. Perfect for casual outings.",
        price: 35.00,
        currency: "SGD",
        colors: [
            {
                name: "Rise and Grind Stitch",
                code: "#2C3E50",
                images: [
                    "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80",
                    "https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?w=800&q=80"
                ],
                inStock: true
            }
        ],
        materials: ["100% Cotton"],
        personalization: {
            available: true,
            options: ["Embroidery"],
            maxCharacters: 8,
            price: 8.00,
            fonts: ["Classic", "Modern"]
        },
        badges: ["New"],
        inStock: true,
        relatedProducts: [1, 3],
        collections: ["New Arrivals"]
    },
    {
        id: 3,
        name: "Travel Organizer Set",
        category: "Lifestyle",
        subcategory: "Travel",
        description: "Complete set of travel organizers for the modern globetrotter. Includes 5 pieces in various sizes.",
        price: 65.00,
        currency: "SGD",
        colors: [
            {
                name: "Midnight Blue",
                code: "#2C3E50",
                images: [
                    "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=800&q=80"
                ],
                inStock: true
            },
            {
                name: "Dusty Rose",
                code: "#D89B6A",
                images: [
                    "https://images.unsplash.com/photo-1553456558-aff63285bdd1?w=800&q=80"
                ],
                inStock: true
            }
        ],
        materials: ["Recycled Polyester", "Water-resistant"],
        features: ["5-piece set", "Multiple compartments", "Mesh panels"],
        sustainability: {
            recycled: true,
            carbonNeutral: false,
            message: "Made from recycled ocean plastics"
        },
        badges: ["Eco-Friendly", "Bestseller"],
        inStock: true,
        relatedProducts: [1, 4],
        collections: ["Travel Edit", "Bestsellers"]
    },
    {
        id: 4,
        name: "Passport Holder",
        category: "Accessories",
        subcategory: "Travel",
        description: "Sleek passport holder with card slots and pen loop. Essential for every journey.",
        price: 28.00,
        currency: "SGD",
        colors: [
            {
                name: "Brown Leather",
                code: "#8B7355",
                images: [
                    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80"
                ],
                inStock: true
            },
            {
                name: "Black",
                code: "#2D2D2D",
                images: [
                    "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=800&q=80"
                ],
                inStock: true
            }
        ],
        materials: ["Vegan Leather"],
        personalization: {
            available: true,
            options: ["Embroidery", "Foil Stamping"],
            maxCharacters: 15,
            price: 12.00,
            fonts: ["Classic", "Modern", "Script"]
        },
        badges: ["Bestseller"],
        inStock: true,
        relatedProducts: [3, 1],
        collections: ["Travel Edit", "Gifts Under $50"]
    },
    {
        id: 5,
        name: "Bamboo Notebook Set",
        category: "Desk & Stationery",
        subcategory: "Notebooks",
        description: "Set of 3 sustainable bamboo notebooks with dotted pages. Perfect for journaling and note-taking.",
        price: 45.00,
        currency: "SGD",
        colors: [
            {
                name: "Natural Bamboo",
                code: "#D4C5B9",
                images: [
                    "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80",
                    "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80"
                ],
                inStock: true
            }
        ],
        materials: ["Bamboo Cover", "Recycled Paper"],
        features: ["3-pack", "Dotted pages", "Elastic closure"],
        sustainability: {
            recycled: true,
            carbonNeutral: true,
            message: "Carbon-neutral production"
        },
        badges: ["Eco-Friendly", "New"],
        inStock: true,
        relatedProducts: [6, 7],
        collections: ["New Arrivals", "Sustainability"]
    },
    {
        id: 6,
        name: "Reusable Water Bottle",
        category: "Home & Wellness",
        subcategory: "Drinkware",
        description: "Insulated stainless steel bottle keeps drinks cold for 24h, hot for 12h. BPA-free and eco-friendly.",
        price: 38.00,
        currency: "SGD",
        colors: [
            {
                name: "Sage Green",
                code: "#8B9D83",
                images: [
                    "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80"
                ],
                inStock: true
            },
            {
                name: "Terracotta",
                code: "#D89B6A",
                images: [
                    "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800&q=80"
                ],
                inStock: true
            },
            {
                name: "Navy",
                code: "#2C3E50",
                images: [
                    "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=800&q=80"
                ],
                inStock: true
            }
        ],
        materials: ["Stainless Steel", "BPA-free"],
        features: ["500ml capacity", "Leak-proof", "Double-wall insulation"],
        personalization: {
            available: true,
            options: ["Laser Engraving"],
            maxCharacters: 10,
            price: 15.00,
            fonts: ["Classic", "Modern"]
        },
        sustainability: {
            recycled: false,
            carbonNeutral: true,
            message: "Reduces single-use plastic waste"
        },
        badges: ["Eco-Friendly", "Bestseller"],
        inStock: true,
        relatedProducts: [5, 8],
        collections: ["Bestsellers", "Sustainability"]
    },
    {
        id: 7,
        name: "Desk Organizer",
        category: "Desk & Stationery",
        subcategory: "Organization",
        description: "Minimalist bamboo desk organizer with multiple compartments. Keep your workspace tidy.",
        price: 52.00,
        currency: "SGD",
        colors: [
            {
                name: "Natural Wood",
                code: "#D4C5B9",
                images: [
                    "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=800&q=80"
                ],
                inStock: true
            }
        ],
        materials: ["Sustainable Bamboo"],
        features: ["Multiple compartments", "Phone stand", "Non-slip base"],
        sustainability: {
            recycled: false,
            carbonNeutral: true,
            message: "Made from sustainable bamboo"
        },
        badges: ["Eco-Friendly"],
        relatedProducts: [5, 9],
        collections: ["Sustainability"]
    },
    {
        id: 8,
        name: "Canvas Tote Bag",
        category: "Bags",
        subcategory: "Tote Bags",
        description: "Classic canvas tote with reinforced handles. Perfect for daily errands and shopping.",
        price: 25.00,
        salePrice: 20.00,
        currency: "SGD",
        colors: [
            {
                name: "Natural Canvas",
                code: "#F4EDE4",
                images: [
                    "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=800&q=80"
                ],
                inStock: true
            },
            {
                name: "Black",
                code: "#2D2D2D",
                images: [
                    "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&q=80"
                ],
                inStock: true
            }
        ],
        materials: ["100% Organic Cotton"],
        personalization: {
            available: true,
            options: ["Screen Printing", "Embroidery"],
            maxCharacters: 20,
            price: 10.00,
            fonts: ["Classic", "Modern", "Script"]
        },
        sustainability: {
            recycled: false,
            carbonNeutral: true,
            message: "Organic cotton, GOTS certified"
        },
        badges: ["Sale", "Eco-Friendly"],
        inStock: true,
        relatedProducts: [1, 3],
        collections: ["Sale", "Sustainability"]
    },
    {
        id: 9,
        name: "Kids Activity Book Set",
        category: "Kids",
        subcategory: "Books",
        description: "Engaging activity books for creative kids. Includes coloring, puzzles, and stickers.",
        price: 32.00,
        currency: "SGD",
        colors: [
            {
                name: "Multicolor",
                code: "#FFB6C1",
                images: [
                    "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=80"
                ],
                inStock: true
            }
        ],
        materials: ["Recycled Paper"],
        features: ["3-book set", "Includes stickers", "Age 4-8"],
        sustainability: {
            recycled: true,
            carbonNeutral: false,
            message: "Printed on recycled paper with soy-based ink"
        },
        badges: ["Eco-Friendly", "New"],
        inStock: true,
        relatedProducts: [5],
        collections: ["New Arrivals", "Kids"]
    },
    {
        id: 10,
        name: "Aromatherapy Candle",
        category: "Home & Wellness",
        subcategory: "Candles",
        description: "Hand-poured soy candle with essential oils. Creates a calming atmosphere.",
        price: 42.00,
        currency: "SGD",
        colors: [
            {
                name: "Lavender Dreams",
                code: "#9B7EC8",
                images: [
                    "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80",
                    "https://images.unsplash.com/photo-1602874801006-57a0b0f2d2f4?w=800&q=80"
                ],
                inStock: true
            },
            {
                name: "Eucalyptus Mint",
                code: "#8B9D83",
                images: [
                    "https://images.unsplash.com/photo-1602874801006-c176ed0a87d5?w=800&q=80"
                ],
                inStock: true
            }
        ],
        materials: ["Soy Wax", "Essential Oils", "Cotton Wick"],
        features: ["50-hour burn time", "Reusable glass jar", "Hand-poured"],
        sustainability: {
            recycled: false,
            carbonNeutral: true,
            message: "Natural, non-toxic ingredients"
        },
        badges: ["Eco-Friendly", "Bestseller"],
        relatedProducts: [6],
        collections: ["Bestsellers", "Gifts"]
    },
    {
        id: 11,
        name: "Yoga Mat",
        category: "Home & Wellness",
        subcategory: "Fitness",
        description: "Premium non-slip yoga mat made from natural rubber. Includes carrying strap.",
        price: 78.00,
        currency: "SGD",
        colors: [
            {
                name: "Sage Green",
                code: "#8B9D83",
                images: [
                    "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80"
                ],
                inStock: true
            },
            {
                name: "Dusty Pink",
                code: "#D89B6A",
                images: [
                    "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80"
                ],
                inStock: true
            }
        ],
        materials: ["Natural Rubber", "Non-toxic"],
        features: ["6mm thick", "Non-slip texture", "Includes strap"],
        sustainability: {
            recycled: false,
            carbonNeutral: true,
            message: "Biodegradable natural rubber"
        },
        badges: ["Eco-Friendly"],
        relatedProducts: [6, 10],
        collections: ["Sustainability"]
    },
    {
        id: 12,
        name: "Lunar New Year Gift Box",
        category: "Gifts",
        subcategory: "Gift Sets",
        description: "Curated gift box for Lunar New Year celebrations. Beautifully packaged with red accents.",
        price: 98.00,
        currency: "SGD",
        colors: [
            {
                name: "Red & Gold",
                code: "#DC143C",
                images: [
                    "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80"
                ],
                inStock: true
            }
        ],
        materials: ["Assorted"],
        features: ["Gift-ready packaging", "Greeting card included", "Limited edition"],
        badges: ["New", "Limited Edition"],
        relatedProducts: [10, 6, 5],
        collections: ["Lunar New Year", "Gifts"]
    }
];

export const getProductById = (id) => products.find(p => p.id === id);

export const getProductsByCategory = (category, subcategory = null) => {
    return products.filter(p => {
        if (subcategory) {
            return p.category === category && p.subcategory === subcategory;
        }
        return p.category === category;
    });
};

export const getProductsByCollection = (collectionName) => {
    return products.filter(p => p.collections?.includes(collectionName));
};

export const getProductsWithBadge = (badge) => {
    return products.filter(p => p.badges?.includes(badge));
};
