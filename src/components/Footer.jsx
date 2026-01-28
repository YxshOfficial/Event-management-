import React from 'react';
import { Instagram, Facebook, Twitter, MapPin, Mail, Phone } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-charcoal text-ivory pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-6">
                        <h2 className="font-serif text-3xl font-bold tracking-wider">
                            LUMIÈRE
                            <span className="text-champagne-gold">.</span>
                        </h2>
                        <p className="text-gray-400 leading-relaxed max-w-xs">
                            Crafting unforgettable moments and curating the finest decor for your special occasions.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="p-2 bg-charcoal-700 rounded-full hover:bg-champagne-gold hover:text-charcoal transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="p-2 bg-charcoal-700 rounded-full hover:bg-champagne-gold hover:text-charcoal transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="p-2 bg-charcoal-700 rounded-full hover:bg-champagne-gold hover:text-charcoal transition-colors">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-champagne-gold font-semibold tracking-wide mb-6">EXPLORE</h3>
                        <ul className="space-y-4">
                            {['Services', 'Portfolio', 'Shop', 'About Us', 'Contact'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-gray-400 hover:text-ivory hover:translate-x-1 inline-block transition-transform">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="text-champagne-gold font-semibold tracking-wide mb-6">SHOP</h3>
                        <ul className="space-y-4">
                            {['Floral & Decor', 'Lighting', 'Furniture', 'Table Settings', 'Gift Baskets'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-gray-400 hover:text-ivory hover:translate-x-1 inline-block transition-transform">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-champagne-gold font-semibold tracking-wide mb-6">CONTACT US</h3>
                        <ul className="space-y-6">
                            <li className="flex items-start space-x-3 text-gray-400">
                                <MapPin className="flex-shrink-0 mt-1" size={18} />
                                <span>123 Event Horizon Blvd.<br />Beverly Hills, CA 90210</span>
                            </li>
                            <li className="flex items-center space-x-3 text-gray-400">
                                <Phone size={18} />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center space-x-3 text-gray-400">
                                <Mail size={18} />
                                <span>hello@lumiere-events.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-charcoal-600 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Lumière Events & Retail. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
