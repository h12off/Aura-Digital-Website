import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface ServiceCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => {
    const { ref, isInView } = useScrollAnimation({ threshold: 0.5 });
    return (
        <div ref={ref} data-cursor-hover className={`bg-brand-light-dark p-8 rounded-lg border border-transparent hover:border-brand-primary transition-all duration-500 transform hover:-translate-y-2 group ${isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
            <div className="text-brand-primary mb-4 group-hover:text-white transition-colors duration-300">
                {icon}
            </div>
            <h3 className="text-2xl font-bold mb-3">{title}</h3>
            <p className="text-gray-400">{description}</p>
            <div className="absolute -inset-px bg-gradient-to-r from-brand-secondary to-brand-primary rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-md"></div>
        </div>
    );
};

export default ServiceCard;
