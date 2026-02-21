import React from 'react';
import { aboutContent } from '../data/mockData';
import { Coffee, Award, Heart, Leaf } from 'lucide-react';

const iconMap = {
  "Premium Arabica Beans": Coffee,
  "Expert Baristas": Award,
  "Cozy Atmosphere": Heart,
  "Sustainable Practices": Leaf
};

export const About = () => {
  return (
    <section id="about" className="py-20 bg-[#1A1A1A]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#D4AF37] mb-4">
              {aboutContent.title}
            </h2>
            <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-8"></div>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {aboutContent.description}
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {aboutContent.highlights.map((highlight, index) => {
              const Icon = iconMap[highlight] || Coffee;
              return (
                <div 
                  key={index}
                  className="bg-[#2B2B2B] p-8 rounded-lg text-center hover:transform hover:scale-105 transition-all duration-300 border border-[#D4AF37]/20 hover:border-[#D4AF37]/50"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-[#D4AF37]/10 rounded-full mb-4">
                    <Icon className="text-[#D4AF37]" size={32} />
                  </div>
                  <h3 className="text-white text-lg font-semibold">
                    {highlight}
                  </h3>
                </div>
              );
            })}
          </div>

          {/* Additional Content */}
          <div className="mt-16 bg-[#2B2B2B] p-8 sm:p-12 rounded-lg border border-[#D4AF37]/20">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#D4AF37] mb-4">
                  Crafted with Passion
                </h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Every cup we serve is a testament to our dedication to excellence. From sourcing the finest beans to perfecting our brewing techniques, we ensure that each visit to Caffe Milion XL is an unforgettable experience.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Our expert baristas are trained in the art of coffee making, bringing years of experience and passion to every drink they create.
                </p>
              </div>
              <div className="relative h-64 md:h-full min-h-[300px] rounded-lg overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1745611274458-bd697adb07c8"
                  alt="Coffee shop interior"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
