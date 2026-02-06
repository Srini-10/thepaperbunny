import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HeroVideoCarousel = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            id: 1,
            image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80',
            title: 'Lunar New Year Collection',
            subtitle: 'Celebrate with red and gold accents',
            cta: 'Shop Now',
            link: '/collections/lunar-new-year'
        },
        {
            id: 2,
            image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1600&q=80',
            title: 'Travel in Style',
            subtitle: 'Essentials for your next adventure',
            cta: 'Explore Travel Edit',
            link: '/collections/travel-edit'
        },
        {
            id: 3,
            image: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=1600&q=80',
            title: 'Thoughtful Gifting',
            subtitle: 'Find the perfect present for everyone',
            cta: 'Gift Finder',
            link: '/gift-finder'
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    return (
        <div className="relative h-[500px] lg:h-[600px] overflow-hidden bg-cream">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0"
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
                    >
                        <div className="absolute inset-0 bg-black/30" />
                    </div>

                    <div className="relative h-full flex items-center justify-center text-center px-4">
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-white max-w-3xl"
                        >
                            <h1 className="text-4xl lg:text-6xl font-heading font-bold mb-4">
                                {slides[currentSlide].title}
                            </h1>
                            <p className="text-xl lg:text-2xl mb-8">
                                {slides[currentSlide].subtitle}
                            </p>
                            <a
                                href={slides[currentSlide].link}
                                className="inline-block btn-primary text-lg"
                            >
                                {slides[currentSlide].cta}
                            </a>
                        </motion.div>
                    </div>
                </motion.div>
            </AnimatePresence>

            <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/80 hover:bg-white rounded-full transition-colors"
            >
                <ChevronLeft className="w-6 h-6 text-dark" />
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/80 hover:bg-white rounded-full transition-colors"
            >
                <ChevronRight className="w-6 h-6 text-dark" />
            </button>

            {/* Indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-2 h-2 rounded-full transition-all ${index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroVideoCarousel;
