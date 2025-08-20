import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const portfolioItems = [
    { id: 1, title: "Project Alpha", category: "Branding", imageUrl: "https://picsum.photos/seed/alpha/600/400" },
    { id: 2, title: "Project Beta", category: "Web Design", imageUrl: "https://picsum.photos/seed/beta/600/400" },
    { id: 3, title: "Project Gamma", category: "Social Media", imageUrl: "https://picsum.photos/seed/gamma/600/400" },
    { id: 4, title: "Project Delta", category: "SEO", imageUrl: "https://picsum.photos/seed/delta/600/400" },
    { id: 5, title: "Project Epsilon", category: "Content", imageUrl: "https://picsum.photos/seed/epsilon/600/400" },
    { id: 6, title: "Project Zeta", category: "Advertising", imageUrl: "https://picsum.photos/seed/zeta/600/400" },
];

const Portfolio: React.FC = () => {
    const { ref, isInView } = useScrollAnimation();
    
    return (
        <section id="portfolio" className="py-20 bg-brand-light-dark">
            <div className="container mx-auto px-6">
                <div ref={ref} className={`transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h2 className="text-4xl font-bold text-center mb-4">Success Stories</h2>
                    <p className="text-lg text-gray-400 text-center max-w-2xl mx-auto mb-12">Check out some of the auras we've created for our amazing clients.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {portfolioItems.map((item, index) => (
                        <div key={item.id} data-cursor-hover className={`relative rounded-lg overflow-hidden group transition-all duration-700 delay-${index*100} ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                            <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-500 flex flex-col justify-end p-6">
                                <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                                    <p className="text-brand-primary text-sm font-semibold">{item.category}</p>
                                    <h3 className="text-2xl font-bold text-white mt-1">{item.title}</h3>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
