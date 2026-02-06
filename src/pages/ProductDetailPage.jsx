import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../data/products';
import { formatPrice } from '../utils/helpers';
import { useCartStore, useWishlistStore } from '../store/store';
import { Heart, ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';
import { toast } from 'react-hot-toast';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import ProductCard from '../components/product/ProductCard';

const ProductDetailPage = () => {
    const { productId } = useParams();
    const product = getProductById(parseInt(productId));

    const [selectedColorIndex, setSelectedColorIndex] = useState(0);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [personalizationText, setPersonalizationText] = useState('');
    const [selectedFont, setSelectedFont] = useState('Classic');

    const { addItem, openCart } = useCartStore();
    const { toggleWishlist, isInWishlist } = useWishlistStore();

    if (!product) {
        return (
            <div className="min-h-screen bg-cream flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-3xl font-heading font-bold text-navy mb-4">Product Not Found</h1>
                    <Link to="/" className="btn-primary">Return to Homepage</Link>
                </div>
            </div>
        );
    }

    const currentColor = product.colors[selectedColorIndex];
    const currentImage = currentColor.images[selectedImageIndex];
    const inWishlist = isInWishlist(product.id);
    const displayPrice = product.salePrice || product.price;

    const handleAddToCart = () => {
        const personalizationData = personalizationText ? {
            text: personalizationText,
            font: selectedFont,
            price: product.personalization.price
        } : null;

        addItem(product, { colorIndex: selectedColorIndex, quantity, personalizationData });
        toast.success('Added to cart!');
        openCart();
    };

    const relatedProducts = product.relatedProducts?.map(id => getProductById(id)).filter(Boolean) || [];

    return (
        <div className="min-h-screen bg-cream">
            {/* Breadcrumbs */}
            <div className="bg-white">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center gap-2 text-sm text-text-secondary">
                        <Link to="/" className="hover:text-navy">Home</Link>
                        <span>/</span>
                        <Link to={`/${product.category.toLowerCase()}`} className="hover:text-navy">{product.category}</Link>
                        <span>/</span>
                        <span className="text-navy">{product.name}</span>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                    {/* Image Gallery */}
                    <div>
                        <div className="card overflow-hidden mb-4">
                            <div className="relative aspect-square bg-cream-light">
                                <img
                                    src={currentImage}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />

                                {/* Badges */}
                                <div className="absolute top-4 left-4 flex flex-col gap-2">
                                    {product.badges?.map((badge) => (
                                        <Badge key={badge} variant={badge}>{badge}</Badge>
                                    ))}
                                </div>

                                {/* Navigation Arrows */}
                                {currentColor.images.length > 1 && (
                                    <>
                                        <button
                                            onClick={() => setSelectedImageIndex((prev) => (prev - 1 + currentColor.images.length) % currentColor.images.length)}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white rounded-full shadow-soft hover:bg-cream"
                                        >
                                            <ChevronLeft className="w-5 h-5" />
                                        </button>
                                        <button
                                            onClick={() => setSelectedImageIndex((prev) => (prev + 1) % currentColor.images.length)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white rounded-full shadow-soft hover:bg-cream"
                                        >
                                            <ChevronRight className="w-5 h-5" />
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Thumbnail Images */}
                        {currentColor.images.length > 1 && (
                            <div className="grid grid-cols-4 gap-2">
                                {currentColor.images.map((img, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImageIndex(index)}
                                        className={`aspect-square rounded-button overflow-hidden border-2 ${selectedImageIndex === index ? 'border-navy' : 'border-transparent'
                                            }`}
                                    >
                                        <img src={img} alt={`View ${index + 1}`} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Info */}
                    <div>
                        <h1 className="text-3xl lg:text-4xl font-heading font-bold text-navy mb-2">
                            {product.name}
                        </h1>
                        <p className="text-text-secondary mb-4">{product.category}</p>

                        {/* Price */}
                        <div className="flex items-center gap-3 mb-6">
                            <span className="text-3xl font-bold text-navy">
                                {formatPrice(displayPrice)}
                            </span>
                            {product.salePrice && (
                                <>
                                    <span className="text-xl text-text-secondary line-through">
                                        {formatPrice(product.price)}
                                    </span>
                                    <Badge variant="sale">
                                        Save {Math.round(((product.price - product.salePrice) / product.price) * 100)}%
                                    </Badge>
                                </>
                            )}
                        </div>

                        {/* Description */}
                        <p className="text-text-secondary mb-6">{product.description}</p>

                        {/* Color Selection */}
                        {product.colors.length > 1 && (
                            <div className="mb-6">
                                <h3 className="font-heading font-semibold text-navy mb-3">
                                    Color: {currentColor.name}
                                </h3>
                                <div className="flex gap-3">
                                    {product.colors.map((color, index) => (
                                        <button
                                            key={index}
                                            onClick={() => {
                                                setSelectedColorIndex(index);
                                                setSelectedImageIndex(0);
                                            }}
                                            className={`w-10 h-10 rounded-full border-2 ${selectedColorIndex === index ? 'border-navy' : 'border-gray-300'
                                                }`}
                                            style={{ backgroundColor: color.code }}
                                            title={color.name}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Personalization */}
                        {product.personalization?.available && (
                            <div className="mb-6 card p-4 bg-forest/5">
                                <h3 className="font-heading font-semibold text-charcoal mb-3">
                                    Personalization Available (+{formatPrice(product.personalization.price)})
                                </h3>
                                <input
                                    type="text"
                                    placeholder="Enter your text"
                                    maxLength={product.personalization.maxCharacters}
                                    value={personalizationText}
                                    onChange={(e) => setPersonalizationText(e.target.value)}
                                    className="input-field mb-3"
                                />
                                {product.personalization.fonts && (
                                    <select
                                        value={selectedFont}
                                        onChange={(e) => setSelectedFont(e.target.value)}
                                        className="input-field"
                                    >
                                        {product.personalization.fonts.map((font) => (
                                            <option key={font} value={font}>{font}</option>
                                        ))}
                                    </select>
                                )}
                                {personalizationText && (
                                    <p className="text-sm text-sage mt-2">
                                        Preview: <span style={{ fontFamily: selectedFont }}>{personalizationText}</span>
                                    </p>
                                )}
                            </div>
                        )}

                        {/* Quantity */}
                        <div className="mb-6">
                            <h3 className="font-heading font-semibold text-navy mb-3">Quantity</h3>
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="px-4 py-2 bg-white border border-border rounded-button hover:bg-cream"
                                >
                                    -
                                </button>
                                <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="px-4 py-2 bg-white border border-border rounded-button hover:bg-cream"
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4 mb-6">
                            <Button
                                variant="primary"
                                size="lg"
                                onClick={handleAddToCart}
                                className="flex-1"
                            >
                                <ShoppingCart className="w-5 h-5" />
                                Add to Cart
                            </Button>
                            <button
                                onClick={() => {
                                    toggleWishlist(product);
                                    toast.success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist!');
                                }}
                                className={`p-4 border-2 rounded-button transition-colors ${inWishlist ? 'bg-red-50 border-red-500' : 'border-border hover:bg-cream'
                                    }`}
                            >
                                <Heart className={`w-6 h-6 ${inWishlist ? 'fill-red-500 text-red-500' : 'text-navy'}`} />
                            </button>
                        </div>

                        {/* Sustainability */}
                        {product.sustainability && (
                            <div className="card p-4 bg-forest/10 border border-forest">
                                <h3 className="font-heading font-semibold text-charcoal mb-2">
                                    Eco-Friendly Choice
                                </h3>
                                <p className="text-sm text-text-secondary">{product.sustainability.message}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <div>
                        <h2 className="text-2xl font-heading font-bold text-navy mb-6">You May Also Like</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {relatedProducts.map((relatedProduct) => (
                                <ProductCard key={relatedProduct.id} product={relatedProduct} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductDetailPage;
