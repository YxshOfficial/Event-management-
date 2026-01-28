import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, ShoppingCart } from 'lucide-react';
import Button from './Button';
import { clsx } from 'clsx';

const Header = ({ onOpenShop, onOpenCart, cartCount = 0 }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Services', href: '#services' },
        { name: 'Portfolio', href: '#portfolio' },
        { name: 'Testimonials', href: '#testimonials' },
        { name: 'Contact', href: '#contact' },
    ];

    // Dynamic text color class
    const textColorClass = isScrolled || isMobileMenuOpen ? 'text-charcoal' : 'text-ivory';
    const logoColorClass = isScrolled || isMobileMenuOpen ? 'text-charcoal' : 'text-ivory';

    return (
        <header
            className={clsx(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out',
                isScrolled ? 'bg-ivory/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
            )}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <div className="flex-shrink-0 z-20">
                    <a href="#" className={clsx("font-serif text-2xl font-bold tracking-wider transition-colors duration-300", logoColorClass)}>
                        LUMIÈRE
                        <span className="text-champagne-gold text-3xl">.</span>
                    </a>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={clsx(
                                "transition-colors font-medium text-sm tracking-wide hover:text-champagne-gold",
                                textColorClass
                            )}
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                {/* CTA & Mobile Menu Toggle */}
                <div className="flex items-center space-x-4 z-20">
                    {/* Cart Button */}
                    <button
                        onClick={onOpenCart}
                        className={clsx("relative p-2 transition-colors duration-300 hover:text-champagne-gold", textColorClass)}
                    >
                        <ShoppingCart size={24} />
                        {cartCount > 0 && (
                            <span className="absolute top-0 right-0 bg-champagne-gold text-charcoal text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                {cartCount}
                            </span>
                        )}
                    </button>

                    <motion.div
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <Button variant="shop" onClick={onOpenShop} className="hidden md:inline-flex gap-2 rounded-full px-5 py-2">
                            <ShoppingBag size={18} />
                            Visit Shop
                        </Button>
                    </motion.div>

                    <button
                        className={clsx("md:hidden transition-colors duration-300", textColorClass)}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="fixed inset-0 top-0 pt-24 bg-ivory z-10 flex flex-col items-center"
                    >
                        <nav className="flex flex-col items-center space-y-6 text-charcoal">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="hover:text-champagne-gold font-medium text-2xl text-charcoal"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <Button variant="shop" onClick={() => { onOpenShop(); setIsMobileMenuOpen(false); }} className="gap-2 rounded-full mt-4">
                                <ShoppingBag size={18} />
                                Visit Shop
                            </Button>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
