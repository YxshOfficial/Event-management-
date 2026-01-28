import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, CreditCard, CheckCircle } from 'lucide-react';
import Button from './Button';

const Cart = ({ isOpen, onClose, cartItems, onRemove, onUpdateQuantity, onCheckout }) => {
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isPaid, setIsPaid] = useState(false);

    // Disable body scroll when cart is open
    React.useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen]);

    const total = cartItems.reduce((sum, item) => {
        const price = parseFloat(item.price.replace('$', ''));
        return sum + (price * (item.qty || 1));
    }, 0).toFixed(2);

    const handlePayment = (e) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate payment processing time
        setTimeout(() => {
            setIsProcessing(false);
            setIsPaid(true);

            // Show success message then close
            setTimeout(() => {
                setIsPaid(false);
                setIsCheckingOut(false);
                onCheckout(); // Clear cart
                onClose();
            }, 3000);
        }, 2000);
    };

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
                        className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm z-[110]"
                    />

                    {/* Cart Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-ivory z-[120] shadow-2xl flex flex-col border-l border-charcoal/5"
                    >
                        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white">
                            <h2 className="font-serif text-2xl text-charcoal">
                                {isCheckingOut ? 'Checkout' : 'Your Bag'} <span className="text-sm font-sans text-gray-400">({cartItems.length} items)</span>
                            </h2>
                            <button onClick={onClose} className="text-gray-400 hover:text-charcoal transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        <div
                            className="flex-1 overflow-y-auto p-6"
                            data-lenis-prevent
                        >
                            {!isCheckingOut ? (
                                /* Cart Items List */
                                cartItems.length > 0 ? (
                                    <div className="space-y-6">
                                        {cartItems.map((item, idx) => (
                                            <motion.div
                                                layout
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                key={`${item.id} -${idx} `}
                                                className="flex gap-4 bg-white p-3 rounded-sm shadow-sm"
                                            >
                                                <div className="w-20 h-20 bg-gray-100 shrink-0 overflow-hidden rounded-sm">
                                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                                </div>
                                                <div className="flex-1 flex flex-col justify-between">
                                                    <div>
                                                        <h4 className="font-serif text-charcoal font-medium line-clamp-1">{item.name}</h4>
                                                        <p className="text-xs text-gray-400 uppercase tracking-wide">{item.category}</p>
                                                    </div>
                                                    <div className="flex justify-between items-center mt-2">
                                                        <div className="flex items-center gap-3">
                                                            <span className="font-medium text-champagne-dark">{item.price}</span>
                                                            <div className="flex items-center border border-gray-200 rounded-sm scale-90 origin-left">
                                                                <button
                                                                    onClick={() => onUpdateQuantity(item.id, (item.qty || 1) - 1)}
                                                                    className="px-2 py-1 text-gray-400 hover:bg-gray-50 hover:text-charcoal transition-colors"
                                                                >
                                                                    -
                                                                </button>
                                                                <span className="w-8 text-center text-xs font-semibold">{item.qty || 1}</span>
                                                                <button
                                                                    onClick={() => onUpdateQuantity(item.id, (item.qty || 1) + 1)}
                                                                    className="px-2 py-1 text-gray-400 hover:bg-gray-50 hover:text-charcoal transition-colors"
                                                                >
                                                                    +
                                                                </button>
                                                            </div>
                                                        </div>
                                                        <button
                                                            onClick={() => onRemove(idx)}
                                                            className="text-gray-400 hover:text-red-500 transition-colors"
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
                                        <CreditCard size={48} className="text-gray-200" />
                                        <p>Your bag is empty.</p>
                                        <Button variant="text" onClick={onClose}>Continue Shopping</Button>
                                    </div>
                                )
                            ) : (
                                /* Checkout Form, Payment, Success */
                                !isPaid ? (
                                    <form id="checkout-form" onSubmit={handlePayment} className="space-y-6">
                                        <div className="space-y-4">
                                            <h3 className="font-medium text-charcoal border-b pb-2">Shipping Information</h3>
                                            <input required type="text" placeholder="Full Name" className="w-full p-3 bg-white border border-gray-200 rounded-sm focus:border-champagne-gold outline-none" />
                                            <input required type="email" placeholder="Email Address" className="w-full p-3 bg-white border border-gray-200 rounded-sm focus:border-champagne-gold outline-none" />
                                            <input required type="text" placeholder="Address" className="w-full p-3 bg-white border border-gray-200 rounded-sm focus:border-champagne-gold outline-none" />
                                            <div className="grid grid-cols-2 gap-4">
                                                <input required type="text" placeholder="City" className="w-full p-3 bg-white border border-gray-200 rounded-sm focus:border-champagne-gold outline-none" />
                                                <input required type="text" placeholder="Zip Code" className="w-full p-3 bg-white border border-gray-200 rounded-sm focus:border-champagne-gold outline-none" />
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <h3 className="font-medium text-charcoal border-b pb-2">Payment Details</h3>
                                            <div className="relative">
                                                <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                                <input required type="text" placeholder="Card Number" className="w-full pl-10 p-3 bg-white border border-gray-200 rounded-sm focus:border-champagne-gold outline-none" />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <input required type="text" placeholder="MM/YY" className="w-full p-3 bg-white border border-gray-200 rounded-sm focus:border-champagne-gold outline-none" />
                                                <input required type="text" placeholder="CVC" className="w-full p-3 bg-white border border-gray-200 rounded-sm focus:border-champagne-gold outline-none" />
                                            </div>
                                        </div>
                                    </form>
                                ) : (
                                    /* Success Message */
                                    <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center"
                                        >
                                            <CheckCircle size={40} />
                                        </motion.div>
                                        <div>
                                            <h3 className="text-2xl font-serif text-charcoal mb-2">Payment Successful!</h3>
                                            <p className="text-gray-500">Thank you for your order. A confirmation email has been sent.</p>
                                        </div>
                                    </div>
                                )
                            )}
                        </div>

                        {cartItems.length > 0 && !isPaid && (
                            <div className="p-6 bg-white border-t border-gray-100">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-gray-500">Subtotal</span>
                                    <span className="text-xl font-serif text-charcoal font-bold">${total}</span>
                                </div>
                                {!isCheckingOut ? (
                                    <Button onClick={() => setIsCheckingOut(true)} variant="primary" className="w-full py-4 text-base">
                                        Proceed to Checkout
                                    </Button>
                                ) : (
                                    <div className="flex gap-4">
                                        <Button onClick={() => setIsCheckingOut(false)} variant="secondary" className="flex-1" disabled={isProcessing}>
                                            Back
                                        </Button>
                                        <Button
                                            type="submit"
                                            form="checkout-form"
                                            variant="primary"
                                            className="flex-1 flex items-center justify-center"
                                            disabled={isProcessing}
                                        >
                                            {isProcessing ? (
                                                <span className="inline-block w-5 h-5 border-2 border-ivory border-t-transparent rounded-full animate-spin mr-2"></span>
                                            ) : null}
                                            {isProcessing ? 'Processing...' : `Pay $${total} `}
                                        </Button>
                                    </div>
                                )}
                            </div>
                        )}
                    </motion.div>
                </React.Fragment>
            )}
        </AnimatePresence>
    );
};

export default Cart;
