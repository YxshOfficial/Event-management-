import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';
import CustomCursor from './components/CustomCursor';
import Hero from './sections/Hero';
import Services from './sections/Services';
import Portfolio from './sections/Portfolio';
import Shop from './sections/Shop';
import About from './sections/About';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';
import Cart from './components/Cart';

function App() {
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item, quantity = 1) => {
    setCartItems(prev => {
      const existingItem = prev.find(i => i.id === item.id);
      if (existingItem) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + quantity } : i);
      }
      return [...prev, { ...item, qty: quantity }];
    });
  };

  const removeFromCart = (indexToRemove) => {
    setCartItems(prev => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const updateCartItemQuantity = (id, newQty) => {
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, qty: Math.max(1, newQty) } : item));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <SmoothScroll>
      <CustomCursor />
      <div className="min-h-screen flex flex-col font-sans text-charcoal bg-ivory overflow-x-hidden">
        <Header
          onOpenShop={() => setIsShopOpen(true)}
          onOpenCart={() => setIsCartOpen(true)}
          cartCount={cartItems.length}
        />

        <main className="flex-grow">
          <Hero />
          <About />
          <Services />
          <Portfolio />
          <Testimonials />
          <Contact />
        </main>

        <Footer />

        {/* Shop Overlay */}
        <Shop
          isOpen={isShopOpen}
          onClose={() => setIsShopOpen(false)}
          onAddToCart={addToCart}
        />

        {/* Cart Drawer */}
        <Cart
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onRemove={removeFromCart}
          onUpdateQuantity={updateCartItemQuantity}
          onCheckout={clearCart}
        />
      </div>
    </SmoothScroll>
  );
}

export default App;
