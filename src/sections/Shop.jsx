import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/Button';
import { categories, shopItems } from '../data/shopData';
import { clsx } from 'clsx';
import { ShoppingBag, Eye, X, Filter, Check } from 'lucide-react';
import Modal from '../components/Modal';

const Shop = ({ isOpen, onClose, onAddToCart }) => {
    const [activeCategory, setActiveCategory] = useState("All");
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [addedItems, setAddedItems] = useState({}); // Track added items for "Added" feedback
    const [quantity, setQuantity] = useState(1);

    // Disable body scroll when shop is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen]);

    // Reset quantity when product modal opens
    useEffect(() => {
        if (selectedProduct) {
            setQuantity(1);
        }
    }, [selectedProduct]);

    const filteredItems = activeCategory === "All"
        ? shopItems
        : shopItems.filter(item => item.category === activeCategory);

    const handleAddToCart = (item, qt = 1, e) => {
        if (e && e.stopPropagation) e.stopPropagation(); // Handle both (item, e) and (item, qty) signatures if needed, but best to be explicit
        // If second arg is event (from grid button), qty is 1. If it's number (from modal), use it.
        const qtyToAdd = typeof qt === 'number' ? qt : 1;

        onAddToCart(item, qtyToAdd);

        // Show visual feedback
        setAddedItems(prev => ({ ...prev, [item.id]: true }));
        setTimeout(() => {
            setAddedItems(prev => ({ ...prev, [item.id]: false }));
        }, 2000);
    };

    return (
        <React.Fragment>
            <AnimatePresence>
                {isOpen && (
                    <React.Fragment>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={onClose}
                            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[90] cursor-pointer"
                        />

                        {/* Main Slide-over Panel */}
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="fixed top-0 left-0 bottom-0 w-full md:w-[90vw] lg:w-[85vw] bg-charcoal z-[100] shadow-2xl overflow-hidden flex flex-col md:flex-row border-r border-charcoal-50"
                        >
                            {/* Sidebar / Header */}
                            <div className="w-full md:w-80 bg-charcoal-50 border-r border-white/5 p-8 flex flex-col h-auto md:h-full z-10 shrink-0">
                                <div className="flex items-center justify-between mb-10 md:mb-12">
                                    <h2 className="font-serif text-3xl text-ivory">The Shop</h2>
                                    <button onClick={onClose} className="md:hidden text-ivory hover:text-champagne-gold">
                                        <X size={28} />
                                    </button>
                                </div>

                                <div className="mb-8 hidden md:block">
                                    <p className="text-gray-400 leading-relaxed text-sm">
                                        Curated wedding essentials, party props, and exclusive decor items delivered to your venue.
                                    </p>
                                </div>

                                <div
                                    className="flex-grow overflow-y-auto pr-2 custom-scrollbar hidden md:block"
                                    data-lenis-prevent // Fix scroll issue
                                >
                                    <h3 className="text-xs font-semibold uppercase tracking-widest text-champagne-dark mb-4 flex items-center gap-2">
                                        <Filter size={14} /> Categories
                                    </h3>
                                    <div className="space-y-1">
                                        {categories.map((cat) => (
                                            <button
                                                key={cat}
                                                onClick={() => setActiveCategory(cat)}
                                                className={clsx(
                                                    "w-full text-left px-3 py-2 text-sm transition-all duration-200 rounded-sm border-l-2",
                                                    activeCategory === cat
                                                        ? "border-champagne-gold bg-white/5 text-ivory font-medium pl-4"
                                                        : "border-transparent text-gray-400 hover:text-ivory hover:bg-white/5"
                                                )}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Mobile Category Scroll (Visible only on mobile) */}
                            <div className="md:hidden p-4 border-b border-white/5 overflow-x-scroll whitespace-nowrap bg-charcoal-50">
                                <div className="flex gap-2">
                                    {categories.map((cat) => (
                                        <button
                                            key={cat}
                                            onClick={() => setActiveCategory(cat)}
                                            className={clsx(
                                                "px-4 py-2 text-sm rounded-full transition-colors border",
                                                activeCategory === cat
                                                    ? "bg-ivory text-charcoal border-ivory"
                                                    : "bg-transparent text-gray-400 border-white/10"
                                            )}
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Product Grid Area */}
                            <div
                                className="flex-1 h-full overflow-y-auto bg-charcoal p-6 md:p-10 relative"
                                data-lenis-prevent // Fix scroll issue
                            >
                                <button
                                    onClick={onClose}
                                    className="absolute top-6 right-6 hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-ivory hover:bg-champagne-gold hover:text-charcoal transition-colors shadow-sm z-50 backdrop-blur-md"
                                >
                                    <X size={20} />
                                </button>

                                <div className="max-w-7xl mx-auto">
                                    <div className="flex items-center justify-between mb-8">
                                        <h3 className="text-2xl font-serif text-ivory">
                                            {activeCategory} <span className="text-gray-500 text-lg font-sans font-normal ml-2">({filteredItems.length} items)</span>
                                        </h3>
                                    </div>

                                    <motion.div
                                        layout
                                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20"
                                    >
                                        <AnimatePresence mode="popLayout">
                                            {filteredItems.map((item) => (
                                                <motion.div
                                                    layout
                                                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                                                    transition={{ duration: 0.4 }}
                                                    key={item.id}
                                                    className="group bg-charcoal-50 rounded-sm overflow-hidden shadow-lg hover:shadow-champagne-gold/10 transition-all duration-300 flex flex-col border border-white/5"
                                                >
                                                    <div className="relative aspect-[4/5] overflow-hidden bg-charcoal-100">
                                                        <img
                                                            src={item.image}
                                                            alt={item.name}
                                                            loading="eager"
                                                            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                                        />
                                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

                                                        {/* Hover Overlay */}
                                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                            <div className="flex gap-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                                                <button
                                                                    onClick={(e) => { e.stopPropagation(); setSelectedProduct(item); }}
                                                                    className="bg-ivory text-charcoal p-3 rounded-full hover:bg-champagne-gold transition-colors shadow-lg"
                                                                    title="Quick View"
                                                                >
                                                                    <Eye size={18} />
                                                                </button>
                                                                <button
                                                                    onClick={(e) => handleAddToCart(item, e)}
                                                                    className={clsx(
                                                                        "p-3 rounded-full transition-colors shadow-lg",
                                                                        addedItems[item.id] ? "bg-green-500 text-white" : "bg-charcoal text-ivory hover:bg-champagne-gold hover:text-charcoal"
                                                                    )}
                                                                    title="Add to Cart"
                                                                >
                                                                    {addedItems[item.id] ? <Check size={18} /> : <ShoppingBag size={18} />}
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="p-4 flex flex-col flex-grow">
                                                        <div className="flex justify-between items-start mb-2">
                                                            <div>
                                                                <span className="text-[10px] uppercase tracking-wider text-gray-400 block mb-1">{item.category}</span>
                                                                <h4 className="font-medium text-ivory group-hover:text-champagne-gold transition-colors">{item.name}</h4>
                                                            </div>
                                                        </div>
                                                        <div className="mt-auto border-t border-white/5 pt-3 flex justify-between items-center">
                                                            <span className="font-serif text-lg text-ivory">{item.price}</span>
                                                            <span className="text-xs text-green-400 bg-green-900/20 px-2 py-1 rounded-full border border-green-900/50">In Stock</span>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </AnimatePresence>
                                    </motion.div>

                                    {filteredItems.length === 0 && (
                                        <div className="flex flex-col items-center justify-center py-32 text-gray-500">
                                            <ShoppingBag size={48} className="mb-4 text-gray-600" />
                                            <p className="text-lg">No items found in {activeCategory}.</p>
                                            <button onClick={() => setActiveCategory("All")} className="text-champagne-gold hover:underline mt-2">View All Items</button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </React.Fragment>
                )}
            </AnimatePresence>

            {/* Quick View Modal */}
            <Modal isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)}>
                {selectedProduct && (
                    <div className="bg-charcoal p-6 md:p-10 flex flex-col md:flex-row gap-8 max-w-4xl w-full rounded-sm shadow-2xl border border-white/10">
                        <div className="w-full md:w-1/2 aspect-square bg-charcoal-50 overflow-hidden rounded-sm">
                            <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="w-full md:w-1/2 flex flex-col justify-center">
                            <span className="text-champagne-gold uppercase tracking-widest text-sm font-semibold mb-2">{selectedProduct.category}</span>
                            <h2 className="text-3xl font-serif text-ivory mb-4">{selectedProduct.name}</h2>
                            <p className="text-2xl font-light text-gray-300 mb-6">{selectedProduct.price}</p>
                            <p className="text-gray-400 mb-8 leading-relaxed">
                                Elevate your event with this exquisite {selectedProduct.name}. Crafted with precision and style, it's the perfect addition to your {selectedProduct.category} collection.
                            </p>

                            <div className="flex items-center gap-4 mb-8">
                                <span className="text-ivory font-medium">Quantity:</span>
                                <div className="flex items-center border border-white/20 rounded-sm">
                                    <button
                                        onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                        className="px-4 py-2 text-gray-400 hover:bg-white/5 transition-colors"
                                    >
                                        -
                                    </button>
                                    <span className="w-12 text-center text-ivory font-medium">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(q => q + 1)}
                                        className="px-4 py-2 text-gray-400 hover:bg-white/5 transition-colors"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <Button
                                    onClick={() => { handleAddToCart(selectedProduct, quantity); setSelectedProduct(null); }}
                                    variant="primary"
                                    className="flex-1"
                                >
                                    Add to Cart
                                </Button>
                                <Button
                                    onClick={() => setSelectedProduct(null)}
                                    variant="outline"
                                >
                                    Close
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </React.Fragment>
    );
};

export default Shop;
