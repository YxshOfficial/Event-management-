import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/Button';
import Section from '../components/Section';

const texts = ["Weddings", "Galas", "Memories", "Experiences"];
const images = [
    "/images/hero-wedding.png",
    "/images/hero-gala.png",
    "/images/hero-party.png",
    "/images/hero-detail.png"
];

const Hero = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % texts.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="home" className="relative min-h-screen flex flex-col md:flex-row overflow-hidden bg-charcoal">
            {/* Left Content */}
            <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 z-10 relative">
                <div className="max-w-lg">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                    >
                        <h2 className="text-champagne-gold font-medium tracking-[0.2em] mb-4 text-sm md:text-base uppercase">
                            Premier Event Planning
                        </h2>
                        <h1 className="text-4xl md:text-7xl lg:text-8xl font-serif text-ivory leading-tight mb-8">
                            We Plan<br />
                            <div className="h-[1.1em] overflow-hidden relative">
                                <AnimatePresence mode="wait">
                                    <motion.span
                                        key={index}
                                        initial={{ y: 50, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        exit={{ y: -50, opacity: 0 }}
                                        transition={{ duration: 0.5 }}
                                        className="block text-champagne-gold"
                                    >
                                        {texts[index]}.
                                    </motion.span>
                                </AnimatePresence>
                            </div>
                        </h1>
                        <p className="text-gray-400 text-lg mb-10 leading-relaxed max-w-md">
                            From intimate gatherings to grand celebrations, we curate experiences that linger in the memory long after the last guest has departed.
                        </p>
                        <div className="flex gap-4">
                            <Button variant="primary">Start Planning</Button>
                            <Button variant="outline">View Portfolio</Button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Right Image */}
            <div className="w-full md:w-1/2 h-[50vh] md:h-screen relative">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5 }}
                        className="absolute inset-0 w-full h-full"
                    >
                        <img
                            src={images[index]}
                            alt="Event Atmosphere"
                            className="w-full h-full object-cover brightness-75"
                        />
                        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-charcoal/50 md:via-transparent md:to-charcoal/90"></div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Hero;
