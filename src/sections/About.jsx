import React from 'react';
import Section from '../components/Section';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <Section id="about" className="bg-charcoal text-ivory py-24">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-16">
                    <div className="md:w-1/2">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.5 }}
                            className="relative"
                        >
                            <img
                                src="/images/about-planner.png"
                                alt="Our Team"
                                className="w-full rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
                            />
                            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-champagne-gold z-[-1] hidden md:block"></div>
                        </motion.div>
                    </div>

                    <div className="md:w-1/2">
                        <span className="text-champagne-gold font-medium tracking-widest uppercase text-sm">About Lumière</span>
                        <h2 className="text-4xl md:text-5xl font-serif mt-2 mb-6 leading-tight">Crafting Stories, <br />Creating Memories</h2>
                        <div className="space-y-6 text-gray-400 leading-relaxed text-lg">
                            <p>
                                Founded in 2015, Lumière was born from a passion for the extraordinary. We believe that every event is a unique narrative waiting to be told.
                            </p>
                            <p>
                                Our philosophy balances unbridled creativity with meticulous precision. Whether it's an intimate garden wedding or a high-profile corporate gala, our team of visionaries works tirelessly to transform your dreams into breathtaking realities.
                            </p>
                            <div className="pt-4">
                                <div className="flex gap-12">
                                    <div>
                                        <h4 className="text-3xl font-serif text-champagne-gold">10+</h4>
                                        <span className="text-sm uppercase tracking-wide">Years Exp.</span>
                                    </div>
                                    <div>
                                        <h4 className="text-3xl font-serif text-champagne-gold">500+</h4>
                                        <span className="text-sm uppercase tracking-wide">Events</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default About;
