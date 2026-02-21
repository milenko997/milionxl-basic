import React from 'react';
import { shopInfo } from '../data/mockData';
import { Phone, MapPin, Clock } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-[#2B2B2B]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#D4AF37] mb-4">
            Visit Us
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-8"></div>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Come experience the finest coffee in town
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            {/* Phone */}
            <div className="bg-[#1A1A1A] p-6 rounded-lg border border-[#D4AF37]/20">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#D4AF37]/10 rounded-full flex items-center justify-center">
                  <Phone className="text-[#D4AF37]" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#D4AF37] mb-2">
                    Phone
                  </h3>
                  <a 
                    href={`tel:${shopInfo.phone}`}
                    className="text-gray-300 hover:text-[#D4AF37] transition-colors text-lg"
                  >
                    {shopInfo.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="bg-[#1A1A1A] p-6 rounded-lg border border-[#D4AF37]/20">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#D4AF37]/10 rounded-full flex items-center justify-center">
                  <MapPin className="text-[#D4AF37]" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#D4AF37] mb-2">
                    Address
                  </h3>
                  <p className="text-gray-300 text-lg">
                    {shopInfo.address}
                  </p>
                  <p className="text-gray-300 text-lg">
                    {shopInfo.city}
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-[#1A1A1A] p-6 rounded-lg border border-[#D4AF37]/20">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#D4AF37]/10 rounded-full flex items-center justify-center">
                  <Clock className="text-[#D4AF37]" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-[#D4AF37] mb-4">
                    Opening Hours
                  </h3>
                  <div className="space-y-2">
                    {shopInfo.hours.map((schedule, index) => (
                      <div 
                        key={index}
                        className="flex justify-between items-center text-gray-300"
                      >
                        <span className="font-medium">{schedule.day}</span>
                        <span>{schedule.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="bg-[#1A1A1A] p-2 rounded-lg border border-[#D4AF37]/20">
            <div className="relative w-full h-full min-h-[400px] lg:min-h-[600px] rounded-lg overflow-hidden">
              <iframe
                src={shopInfo.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '400px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Caffe Milion XL Location"
                className="absolute inset-0 w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
