import React from 'react';
import Section from '../components/Section';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        text: "Lumière transformed our wedding into a fairy tale. The attention to detail was simply unmatched.",
        author: "Sarah & James",
        role: "Wedding Clients"
    },
    {
        text: "Professional, creative, and incredibly seamless. They handled our corporate gala with absolute precision.",
        author: "Michael Sterling",
        role: "CEO, Sterling Corp"
    },
    {
        text: "The decor was breathtaking. Every guest was in awe. I couldn't have asked for a better partner.",
        author: "Elena Rodriguez",
        role: "Birthday Host"
    }
];

const Testimonials = () => {
    return (
        <Section id="testimonials" className="bg-ivory py-24">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-champagne-gold font-medium tracking-widest uppercase text-sm">Testimonials</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-charcoal mt-2">Words of Love</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {testimonials.map((item, idx) => (
                        <div key={idx} className="bg-white p-10 shadow-sm border border-ivory-dark relative">
                            <Quote size={40} className="text-champagne-gold/20 absolute top-6 left-6" />
                            <p className="text-charcoal-400 italic mb-8 relative z-10 leading-relaxed font-serif text-lg">
                                "{item.text}"
                            </p>
                            <div>
                                <h4 className="font-semibold text-charcoal">{item.author}</h4>
                                <span className="text-xs uppercase tracking-wide text-champagne-dark">{item.role}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
};

export default Testimonials;
