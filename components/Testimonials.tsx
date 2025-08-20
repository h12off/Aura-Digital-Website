import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const testimonialsData = [
    {
        quote: "Aura Digital didn't just meet our expectations; they shattered them. Our online presence has never been stronger.",
        author: "Jane Doe",
        role: "CEO, Innovate Inc."
    },
    {
        quote: "The creativity and dedication of their team are unmatched. They truly understand our brand's essence.",
        author: "John Smith",
        role: "Marketing Director, TechSolutions"
    },
    {
        quote: "Working with them was a game-changer. Our ROI has increased by 300% since we partnered up.",
        author: "Emily White",
        role: "Founder, Bloom Co."
    },
    {
        quote: "From SEO to social media, their comprehensive strategy took our business to the next level. Highly recommended!",
        author: "Michael Brown",
        role: "Owner, Gourmet Goods"
    },
];


const TestimonialCard: React.FC<{ quote: string; author: string; role: string; }> = ({ quote, author, role }) => {
    return (
        <div data-cursor-hover className="flex-shrink-0 w-80 md:w-96 bg-brand-light-dark p-8 rounded-lg border border-gray-700 snap-center relative overflow-hidden">
            <div className="absolute top-4 right-4 text-brand-secondary opacity-30">
                <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M6 17h3l2-4V7H5v6h3l-2 4zm8 0h3l2-4V7h-6v6h3l-2 4z"/></svg>
            </div>
            <p className="text-lg italic text-gray-300 z-10 relative">"{quote}"</p>
            <div className="mt-6">
                <p className="font-bold text-white">{author}</p>
                <p className="text-sm text-brand-primary">{role}</p>
            </div>
        </div>
    );
};


const Testimonials: React.FC = () => {
    const { ref, isInView } = useScrollAnimation();

    return (
        <section id="testimonials" className="py-20 bg-brand-dark">
            <div className="container mx-auto px-6">
                 <div ref={ref} className={`transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h2 className="text-4xl font-bold text-center mb-4">What Our Clients Say</h2>
                    <p className="text-lg text-gray-400 text-center max-w-2xl mx-auto mb-12">We thrive on our clients' success, and they have a lot to say about us.</p>
                </div>
            </div>
            <div className={`flex space-x-8 p-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide transition-opacity duration-1000 ${isInView ? 'opacity-100' : 'opacity-0'}`}>
                {testimonialsData.map((testimonial, index) => (
                    <TestimonialCard key={index} {...testimonial} />
                ))}
                 {testimonialsData.map((testimonial, index) => (
                    <TestimonialCard key={index + testimonialsData.length} {...testimonial} />
                ))}
            </div>
        </section>
    );
};

export default Testimonials;