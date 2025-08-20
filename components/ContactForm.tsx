import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const ContactForm: React.FC = () => {
    const { ref, isInView } = useScrollAnimation();
    
    return (
        <section id="contact" className="py-20 bg-brand-light-dark">
            <div className="container mx-auto px-6">
                 <div ref={ref} className={`transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h2 className="text-4xl font-bold text-center mb-4">Let's Create Together</h2>
                    <p className="text-lg text-gray-400 text-center max-w-2xl mx-auto mb-12">Have a project in mind? We'd love to hear about it. Drop us a line.</p>
                </div>

                <form className={`max-w-xl mx-auto transition-all duration-1000 delay-300 ${isInView ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="mb-6">
                        <label htmlFor="name" className="block text-gray-400 mb-2">Your Name</label>
                        <input type="text" id="name" name="name" className="w-full bg-brand-dark border border-gray-700 rounded-md py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all" />
                    </div>
                    <div className="mb-6">
                        <label htmlFor="email" className="block text-gray-400 mb-2">Your Email</label>
                        <input type="email" id="email" name="email" className="w-full bg-brand-dark border border-gray-700 rounded-md py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all" />
                    </div>
                    <div className="mb-6">
                        <label htmlFor="message" className="block text-gray-400 mb-2">Your Message</label>
                        <textarea id="message" name="message" rows={5} className="w-full bg-brand-dark border border-gray-700 rounded-md py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all"></textarea>
                    </div>
                    <div className="text-center">
                        <button type="submit" className="bg-brand-secondary text-white font-bold py-3 px-12 rounded-full text-lg hover:bg-opacity-80 transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(155,93,229,0.5)]">
                            Send Message
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default ContactForm;
