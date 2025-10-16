'use client';

import { useState, useEffect } from 'react';

interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
  service: string;
  date: string;
  image: string;
}

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
  theme?: 'dark' | 'light';
  autoPlay?: boolean;
  interval?: number;
}

export default function TestimonialCarousel({ 
  testimonials, 
  theme = 'dark',
  autoPlay = true,
  interval = 5000
}: TestimonialCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!autoPlay) return;
    
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, interval);

    return () => clearInterval(timer);
  }, [autoPlay, interval, testimonials.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const isDark = theme === 'dark';
  const bgClass = isDark ? 'bg-black/20 backdrop-blur-md' : 'bg-white';
  const borderClass = isDark ? 'border-white/10' : 'border-gray-200';
  const textClass = isDark ? 'text-white' : 'text-natural-charcoal-800';
  const textSecondaryClass = isDark ? 'text-white/70' : 'text-natural-charcoal-600';

  if (testimonials.length === 0) return null;

  const current = testimonials[currentIndex];

  return (
    <div className={`${bgClass} border ${borderClass} rounded-3xl p-8 relative`}>
      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className={`absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full ${isDark ? 'bg-white/20 hover:bg-white/30' : 'bg-gray-200 hover:bg-gray-300'} flex items-center justify-center transition-all z-10`}
      >
        <i className={`ri-arrow-left-s-line text-xl ${textClass}`}></i>
      </button>
      
      <button
        onClick={goToNext}
        className={`absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full ${isDark ? 'bg-white/20 hover:bg-white/30' : 'bg-gray-200 hover:bg-gray-300'} flex items-center justify-center transition-all z-10`}
      >
        <i className={`ri-arrow-right-s-line text-xl ${textClass}`}></i>
      </button>

      {/* Testimonial Content */}
      <div className="text-center px-12">
        {/* Profile Image */}
        <div className="mb-6">
          <img
            src={current.image}
            alt={current.name}
            className="w-20 h-20 rounded-full mx-auto border-4 border-amber-400 object-cover"
          />
        </div>

        {/* Rating Stars */}
        <div className="flex justify-center text-amber-400 text-xl mb-4">
          {[...Array(current.rating)].map((_, i) => (
            <span key={i}>⭐</span>
          ))}
        </div>

        {/* Testimonial Text */}
        <p className={`${textClass} text-lg mb-6 italic leading-relaxed`}>
          "{current.text}"
        </p>

        {/* Author Info */}
        <div className="mb-4">
          <h4 className={`${textClass} font-bold text-xl mb-1`}>{current.name}</h4>
          <p className={`${textSecondaryClass} text-sm`}>{current.location}</p>
        </div>

        {/* Service Tag */}
        <div className={`inline-block px-4 py-2 rounded-full ${isDark ? 'bg-amber-500/20 text-amber-400' : 'bg-natural-sage-100 text-natural-sage-700'} text-sm font-medium`}>
          {current.service}
        </div>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center gap-2 mt-8">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex 
                ? 'bg-amber-400 w-8' 
                : isDark ? 'bg-white/30 hover:bg-white/50' : 'bg-gray-300 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
