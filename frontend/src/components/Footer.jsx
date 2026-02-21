import React from 'react';
import { shopInfo } from '../data/mockData';
import { Coffee, Phone, Mail, MapPin } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#1A1A1A] border-t border-[#D4AF37]/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Coffee className="text-[#D4AF37]" size={32} />
              <h3 className="text-2xl font-bold text-[#D4AF37]">
                Caffe Milion XL
              </h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Experience coffee perfection where every cup tells a story. Serving the finest artisanal coffee since 2015.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-[#D4AF37] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('hero')}
                  className="text-gray-400 hover:text-[#D4AF37] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-gray-400 hover:text-[#D4AF37] transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('gallery')}
                  className="text-gray-400 hover:text-[#D4AF37] transition-colors"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('reviews')}
                  className="text-gray-400 hover:text-[#D4AF37] transition-colors"
                >
                  Reviews
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-400 hover:text-[#D4AF37] transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-[#D4AF37] mb-4">
              Contact Info
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="text-[#D4AF37] flex-shrink-0 mt-1" size={18} />
                <a 
                  href={`tel:${shopInfo.phone}`}
                  className="text-gray-400 hover:text-[#D4AF37] transition-colors"
                >
                  {shopInfo.phone}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="text-[#D4AF37] flex-shrink-0 mt-1" size={18} />
                <a 
                  href={`mailto:${shopInfo.email}`}
                  className="text-gray-400 hover:text-[#D4AF37] transition-colors"
                >
                  {shopInfo.email}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="text-[#D4AF37] flex-shrink-0 mt-1" size={18} />
                <span className="text-gray-400">
                  {shopInfo.address}<br />{shopInfo.city}
                </span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-lg font-semibold text-[#D4AF37] mb-4">
              Opening Hours
            </h4>
            <ul className="space-y-2">
              <li className="flex justify-between text-gray-400">
                <span>Mon - Wed:</span>
                <span className="text-white">7AM - 8PM</span>
              </li>
              <li className="flex justify-between text-gray-400">
                <span>Thu:</span>
                <span className="text-white">7AM - 9PM</span>
              </li>
              <li className="flex justify-between text-gray-400">
                <span>Fri:</span>
                <span className="text-white">7AM - 10PM</span>
              </li>
              <li className="flex justify-between text-gray-400">
                <span>Sat:</span>
                <span className="text-white">8AM - 10PM</span>
              </li>
              <li className="flex justify-between text-gray-400">
                <span>Sun:</span>
                <span className="text-white">8AM - 7PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#D4AF37]/20 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            &copy; {currentYear} Caffe Milion XL. All rights reserved. Crafted with passion.
          </p>
        </div>
      </div>
    </footer>
  );
};
