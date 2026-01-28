import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const Modal = ({ isOpen, onClose, children }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <React.Fragment>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-charcoal/90 z-[60] backdrop-blur-sm cursor-pointer"
                    />

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed inset-0 pointer-events-none flex items-center justify-center z-[70] p-4 md:p-10"
                    >
                        <div className="relative pointer-events-auto max-w-6xl w-full max-h-[90vh] bg-transparent flex flex-col items-center justify-center">
                            <button
                                onClick={onClose}
                                className="absolute -top-12 right-0 text-ivory hover:text-champagne-gold transition-colors"
                            >
                                <X size={32} />
                            </button>
                            {children}
                        </div>
                    </motion.div>
                </React.Fragment>
            )}
        </AnimatePresence>
    );
};

export default Modal;
