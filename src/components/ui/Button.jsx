import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    onClick,
    disabled = false,
    type = 'button',
    ...props
}) => {
    const baseStyles = 'font-medium transition-all duration-200 inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-navy text-white hover:bg-navy-dark',
        secondary: 'bg-sage text-white hover:bg-sage-dark',
        terracotta: 'bg-terracotta text-white hover:bg-terracotta-dark',
        outline: 'border-2 border-navy text-navy hover:bg-navy hover:text-white',
        ghost: 'text-navy hover:bg-cream-dark',
    };

    const sizes = {
        sm: 'px-4 py-2 text-sm rounded-button',
        md: 'px-6 py-3 text-base rounded-button',
        lg: 'px-8 py-4 text-lg rounded-button',
    };

    return (
        <motion.button
            whileHover={{ scale: disabled ? 1 : 1.02 }}
            whileTap={{ scale: disabled ? 1 : 0.98 }}
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
