import React from 'react';
import { getFeaturedCollections } from '../../data/collections';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const CollectionShowcase = () => {
    const featuredCollections = getFeaturedCollections().slice(0, 3);

    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-10">
                    <h2 className="text-3xl lg:text-4xl font-heading font-bold text-navy mb-3">
                        Featured Collections
                    </h2>
                    <p className="text-text-secondary max-w-2xl mx-auto">
                        Curated selections for every occasion and style.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {featuredCollections.map((collection, index) => (
                        <motion.div
                            key={collection.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Link
                                to={`/collections/${collection.slug}`}
                                className="group block relative overflow-hidden rounded-image h-96"
                            >
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                    style={{ backgroundImage: `url(${collection.image})` }}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                                </div>

                                <div className="relative h-full flex flex-col justify-end p-6 text-white">
                                    {collection.badge && (
                                        <span className="inline-block bg-success px-3 py-1 rounded text-xs font-medium mb-2 w-fit">
                                            {collection.badge}
                                        </span>
                                    )}
                                    <h3 className="text-2xl font-heading font-bold mb-2 group-hover:text-terracotta transition-colors">
                                        {collection.name}
                                    </h3>
                                    <p className="text-sm mb-3">{collection.description}</p>
                                    {collection.promotion && (
                                        <p className="text-xs bg-terracotta px-3 py-1 rounded w-fit">
                                            {collection.promotion}
                                        </p>
                                    )}
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CollectionShowcase;
