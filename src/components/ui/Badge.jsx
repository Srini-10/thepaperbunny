import React from 'react';

const Badge = ({ children, variant = 'default', className = '' }) => {
    const variants = {
        new: 'bg-terracotta text-white',
        sale: 'bg-red-500 text-white',
        'eco-friendly': 'bg-success text-white',
        bestseller: 'bg-navy text-white',
        default: 'bg-sage text-white',
    };

    return (
        <span className={`px-2 py-1 text-xs font-medium rounded uppercase ${variants[variant.toLowerCase()] || variants.default} ${className}`}>
            {children}
        </span>
    );
};

export default Badge;
