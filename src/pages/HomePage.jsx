import React from 'react';
import HeroVideoCarousel from '../components/home/HeroVideoCarousel';
import QuickLinks from '../components/home/QuickLinks';
import NewArrivalsSection from '../components/home/NewArrivalsSection';
import CollectionShowcase from '../components/home/CollectionShowcase';

const HomePage = () => {
    return (
        <div className="min-h-screen">
            <HeroVideoCarousel />
            <QuickLinks />
            <NewArrivalsSection />
            <CollectionShowcase />

            {/* Category Explorer Section */}
            <section className="py-16 bg-cream">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl lg:text-4xl font-heading font-bold text-navy mb-3">
                            Shop by Category
                        </h2>
                        <p className="text-text-secondary max-w-2xl mx-auto">
                            Explore our full range of thoughtful products.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {['Bags', 'Wear', 'Lifestyle', 'Home & Wellness', 'Kids', 'Desk & Stationery', 'Gifts', 'Sale'].map((category) => (
                            <a
                                key={category}
                                href={`/${category.toLowerCase().replace(/\s+&\s+/g, '-').replace(/\s+/g, '-')}`}
                                className="card p-6 text-center hover:shadow-soft-lg transition-shadow group"
                            >
                                <h3 className="font-heading font-semibold text-charcoal group-hover:text-gold transition-colors">
                                    {category}
                                </h3>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Sustainability Banner */}
            <section className="py-16 bg-forest/5">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl lg:text-4xl font-heading font-bold text-charcoal mb-4">
                            Planet-Friendly Choices
                        </h2>
                        <p className="text-lg text-text-secondary mb-6">
                            Every eco-friendly purchase helps us plant trees and reduce plastic waste.
                            Together, we're making a difference.
                        </p>
                        <a href="/sustainability" className="btn-secondary">
                            Learn About Our Impact
                        </a>
                    </div>
                </div>
            </section>

            {/* Club TPB Signup */}
            <section className="py-16 bg-charcoal text-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">
                            Join Club TPB
                        </h2>
                        <p className="text-lg mb-6 text-ivory-light">
                            Earn points on every purchase, get exclusive rewards, and enjoy birthday treats.
                            Sign up now and get 500 bonus points!
                        </p>
                        <a href="/club-tpb" className="inline-block bg-gold text-charcoal px-8 py-4 rounded-button font-medium hover:bg-gold-dark transition-colors">
                            Join Now - It's Free!
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
