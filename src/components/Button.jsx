import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Button = ({ children, className, variant = 'primary', ...props }) => {
    const baseStyles = 'inline-flex items-center justify-center px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 rounded-none focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-charcoal text-ivory hover:bg-champagne-gold hover:text-charcoal hover:scale-[1.02] active:scale-95',
        secondary: 'border border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory hover:scale-[1.02] active:scale-95',
        outline: 'border border-ivory text-ivory hover:bg-ivory hover:text-charcoal',
        text: 'text-charcoal hover:text-champagne-gold underline-offset-4 hover:underline p-0',
        shop: 'bg-champagne-gold text-charcoal font-semibold shadow-md hover:shadow-lg hover:brightness-110' // Special shop button
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={twMerge(baseStyles, variants[variant], className)}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
