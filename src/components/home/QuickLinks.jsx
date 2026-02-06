import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Instagram, MapPin, Award } from 'lucide-react';

const QuickLinks = () => {
    const links = [
        {
            id: 1,
            icon: Truck,
            label: 'Free Shipping',
            subtitle: 'Orders over $60',
            link: '/shipping',
            color: 'bg-sage'
        },
        {
            id: 2,
            icon: Instagram,
            label: '#TPBEVERYDAY',
            subtitle: 'Share your moments',
            link: '/community',
            color: 'bg-terracotta'
        },
        {
            id: 3,
            icon: MapPin,
            label: 'Our Stores',
            subtitle: '2 locations in SG',
            link: '/stores',
            color: 'bg-navy'
        },
        {
            id: 4,
            icon: Award,
            label: 'Club TPB',
            subtitle: 'Earn rewards',
            link: '/club-tpb',
            color: 'bg-success'
        }
    ];

    return (
        <div className="py-12 bg-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {links.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.id}
                                to={item.link}
                                className="flex flex-col items-center text-center p-6 rounded-card hover:shadow-soft transition-shadow group"
                            >
                                <div className={`${item.color} text-white p-4 rounded-full mb-3 group-hover:scale-110 transition-transform`}>
                                    <Icon className="w-6 h-6" />
                                </div>
                                <h3 className="font-heading font-semibold text-navy mb-1">{item.label}</h3>
                                <p className="text-sm text-text-secondary">{item.subtitle}</p>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default QuickLinks;
