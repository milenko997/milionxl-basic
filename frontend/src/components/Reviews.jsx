import React from 'react';
import { reviews } from '../data/mockData';
import { Star, Quote } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';

export const Reviews = () => {
  return (
    <section id="reviews" className="py-20 bg-[#1A1A1A]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#D4AF37] mb-4">
            What Our Customers Say
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-8"></div>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Read reviews from our valued customers on Google
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div 
              key={review.id}
              className="bg-[#2B2B2B] p-6 rounded-lg border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote className="text-[#D4AF37] opacity-50" size={32} />
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    size={18}
                    className={index < review.rating ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-gray-600'}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-300 mb-6 leading-relaxed">
                {review.comment}
              </p>

              {/* Reviewer Info */}
              <div className="flex items-center justify-between pt-4 border-t border-[#D4AF37]/20">
                <div className="flex items-center space-x-3">
                  <Avatar className="bg-[#D4AF37] text-[#2B2B2B]">
                    <AvatarFallback className="bg-[#D4AF37] text-[#2B2B2B] font-semibold">
                      {review.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-white font-semibold">
                      {review.name}
                    </p>
                    <p className="text-gray-400 text-sm">
                      {review.date}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google Reviews Link */}
        <div className="text-center mt-12">
          <a
            href="https://www.google.com/search?q=caffe+milion+xl+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-[#D4AF37] text-[#2B2B2B] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#C19A2E] transition-all duration-300 transform hover:scale-105"
          >
            <span>View All Reviews on Google</span>
            <Star size={20} className="fill-[#2B2B2B]" />
          </a>
        </div>
      </div>
    </section>
  );
};
