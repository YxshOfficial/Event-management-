import React from 'react';
import Section from '../components/Section';
import { services } from '../data/servicesData';
import { motion } from 'framer-motion';

const Services = () => {
    return (
        <Section id="services" className="bg-ivory relative">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-champagne-gold font-medium tracking-widest uppercase text-sm">What We Do</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-charcoal mt-2 mb-6">Curated Experiences</h2>
                    <div className="w-24 h-1 bg-champagne-gold mx-auto mb-6"></div>
                    <p className="text-charcoal-400">
                        Our expertise spans the entire spectrum of event management, ensuring no detail is overlooked.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -10 }}
                            className="group relative bg-white border border-ivory-dark p-8 md:p-10 shadow-sm hover:shadow-2xl hover:shadow-champagne/20 transition-all duration-300"
                        >
                            <div className="absolute top-0 right-0 w-20 h-20 bg-champagne-gold/10 rounded-bl-[100px] -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500 ease-in-out origin-top-right"></div>

                            <div className="w-14 h-14 bg-charcoal text-champagne-gold flex items-center justify-center rounded-full mb-6 group-hover:bg-champagne-gold group-hover:text-charcoal transition-colors duration-300 relative z-10">
                                <service.icon size={28} strokeWidth={1.5} />
                            </div>

                            <h3 className="text-2xl font-serif text-charcoal mb-4 group-hover:text-champagne-dark transition-colors">{service.title}</h3>
                            <p className="text-gray-500 leading-relaxed group-hover:text-charcoal-400 transition-colors">
                                {service.description}
                            </p>

                            <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                                <span className="text-sm font-semibold uppercase tracking-wider text-charcoal cursor-pointer">Learn More</span>
                                <span className="text-champagne-gold text-xl">→</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </Section>
    );
};

export default Services;
