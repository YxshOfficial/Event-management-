import React from 'react';
import Section from '../components/Section';
import Button from '../components/Button';

const Contact = () => {
    return (
        <Section id="contact" className="bg-ivory-dark relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div className="absolute top-0 right-0 w-96 h-96 bg-charcoal rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-champagne-gold rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto bg-white shadow-xl p-8 md:p-16">
                    <div className="text-center mb-10">
                        <span className="text-champagne-gold font-medium tracking-widest uppercase text-sm">Get in Touch</span>
                        <h2 className="text-4xl font-serif text-charcoal mt-2">Let's Create Magic</h2>
                    </div>

                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-1">
                                <label className="text-sm uppercase tracking-wide text-gray-400">Name</label>
                                <input type="text" className="w-full border-b border-gray-300 focus:border-champagne-gold outline-none py-2 bg-transparent transition-colors text-base" placeholder="Your Name" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm uppercase tracking-wide text-gray-400">Email</label>
                                <input type="email" className="w-full border-b border-gray-300 focus:border-champagne-gold outline-none py-2 bg-transparent transition-colors text-base" placeholder="your@email.com" />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm uppercase tracking-wide text-gray-400">Event Type</label>
                            <select className="w-full border-b border-gray-300 focus:border-champagne-gold outline-none py-2 bg-transparent transition-colors text-charcoal text-base">
                                <option>Wedding</option>
                                <option>Corporate Gala</option>
                                <option>Private Party</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm uppercase tracking-wide text-gray-400">Message</label>
                            <textarea rows="4" className="w-full border-b border-gray-300 focus:border-champagne-gold outline-none py-2 bg-transparent transition-colors resize-none text-base" placeholder="Tell us about your vision..."></textarea>
                        </div>

                        <div className="text-center mt-10">
                            <Button variant="primary" className="w-full md:w-auto min-w-[200px]">Send Message</Button>
                        </div>
                    </form>
                </div>
            </div>
        </Section>
    );
};

export default Contact;
