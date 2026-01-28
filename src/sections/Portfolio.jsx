import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Section from '../components/Section';
import Modal from '../components/Modal';
import { portfolioItems } from '../data/portfolioData';
import { clsx } from 'clsx';
import { Plus } from 'lucide-react';

const Portfolio = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <Section id="portfolio" className="bg-charcoal text-ivory">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
                    <div>
                        <span className="text-champagne-gold font-medium tracking-widest uppercase text-sm">Our Portfolio</span>
                        <h2 className="text-4xl md:text-5xl font-serif mt-2">Captured Moments</h2>
                    </div>
                    <div className="mt-6 md:mt-0 max-w-md">
                        <p className="text-gray-400">
                            A glimpse into the spectacular events we've had the honor of bringing to life.
                        </p>
                    </div>
                </div>

                {/* Masonry Grid Hint - Using CSS columns for true masonry or just a grid for simplicity with spans. 
            For true masonry usually a library is needed or flex-col wrapping. 
            We'll use a responsive grid with row/col spans for the "feel".
        */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
                    {portfolioItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={clsx(
                                "relative group overflow-hidden cursor-pointer rounded-sm",
                                item.size === 'tall' ? 'md:row-span-2' : '',
                                item.size === 'wide' ? 'md:col-span-2' : ''
                            )}
                            onClick={() => setSelectedImage(item)}
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 text-center p-4">
                                    <span className="text-champagne-gold text-xs tracking-widest uppercase mb-2 block">{item.category}</span>
                                    <h3 className="text-ivory font-serif text-2xl">{item.title}</h3>
                                    <div className="w-10 h-10 border border-ivory/30 rounded-full flex items-center justify-center mx-auto mt-4 text-ivory">
                                        <Plus size={20} />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <Modal isOpen={!!selectedImage} onClose={() => setSelectedImage(null)}>
                {selectedImage && (
                    <img
                        src={selectedImage.image}
                        alt={selectedImage.title}
                        className="w-auto h-auto max-h-[85vh] max-w-full rounded-sm shadow-2xl"
                    />
                )}
            </Modal>
        </Section>
    );
};

export default Portfolio;
