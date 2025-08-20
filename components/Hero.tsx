import React, { useState } from 'react';

const Hero: React.FC = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setMousePos({ x: event.clientX - rect.left, y: event.clientY - rect.top });
    };

    return (
        <section
            id="home"
            className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-light-dark"
            onMouseMove={handleMouseMove}
        >
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(155, 93, 229, 0.15), transparent 80%)`,
                }}
            />
            
            <div className="text-center z-10 px-4">
                <h1 className="text-5xl md:text-8xl font-extrabold mb-4 animate-text-gradient bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent bg-clip-text text-transparent bg-[200%_auto]">
                    We Don't Just Market.
                </h1>
                <h2 className="text-5xl md:text-8xl font-extrabold bg-gradient-to-r from-brand-accent via-brand-secondary to-brand-primary bg-clip-text text-transparent bg-[200%_auto] animate-text-gradient">
                    We Create Auras.
                </h2>
                <p className="text-lg md:text-xl max-w-3xl mx-auto mt-6 text-gray-300">
                    Transforming brands with cutting-edge digital strategies that captivate, engage, and convert. Let's make your brand unforgettable.
                </p>
                <a href="#contact" className="mt-8 inline-block bg-brand-primary text-brand-dark font-bold py-3 px-8 rounded-full text-lg hover:bg-opacity-80 transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(0,245,212,0.5)]">
                    Start Your Journey
                </a>
            </div>
            
            <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-brand-secondary rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-spotlight"></div>
            <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-brand-accent rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-spotlight animation-delay-4000"></div>

        </section>
    );
};

export default Hero;
