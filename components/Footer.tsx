import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-brand-dark border-t border-gray-800 py-8">
            <div className="container mx-auto px-6 text-center text-gray-500">
                <div className="flex justify-center space-x-6 mb-4">
                    <a href="#" className="hover:text-brand-primary transition-colors" aria-label="Twitter">Twitter</a>
                    <a href="#" className="hover:text-brand-primary transition-colors" aria-label="LinkedIn">LinkedIn</a>
                    <a href="#" className="hover:text-brand-primary transition-colors" aria-label="Instagram">Instagram</a>
                </div>
                <p>&copy; {new Date().getFullYear()} Aura Digital. All Rights Reserved.</p>
                <p className="text-sm mt-2">Crafted to inspire.</p>
            </div>
        </footer>
    );
};

export default Footer;
