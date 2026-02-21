import React from 'react';
import { heroContent } from '../data/mockData';
import { ChevronDown } from 'lucide-react';

export const Hero = () => {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroContent.heroImage}
          alt="Coffee shop interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B2B2B]/70 via-[#2B2B2B]/60 to-[#2B2B2B]/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#D4AF37] mb-6 animate-fade-in">
          {heroContent.title}
        </h1>
        <p className="text-2xl sm:text-3xl lg:text-4xl text-white mb-4 font-light">
          {heroContent.subtitle}
        </p>
        <p className="text-lg sm:text-xl text-gray-300 mb-12">
          {heroContent.description}
        </p>
        
        <button 
          onClick={scrollToAbout}
          className="bg-[#D4AF37] text-[#2B2B2B] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#C19A2E] transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Discover Our Story
        </button>
      </div>

      {/* Scroll Indicator */}
      <button 
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 text-[#D4AF37] animate-bounce"
      >
        <ChevronDown size={40} />
      </button>
    </section>
  );
};
