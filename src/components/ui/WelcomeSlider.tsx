'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import ResilientImage from '@/components/ui/ResilientImage';
import { 
  Clock, Church, Phone, CalendarDays, ImageIcon, Users, 
  Heart, BookOpen, Info, Mail, Music, Star, Home, MapPin,
  ChevronLeft, ChevronRight
} from 'lucide-react';

interface Slide {
  id: number;
  title: string;
  description: string;
  image_url?: string | null;
  icon: string;
  link_url: string;
  link_text: string;
}

interface WelcomeSliderProps {
  slides: Slide[];
}

const iconMap: Record<string, React.ElementType> = {
  clock: Clock,
  church: Church,
  phone: Phone,
  calendar: CalendarDays,
  image: ImageIcon,
  users: Users,
  heart: Heart,
  book: BookOpen,
  info: Info,
  mail: Mail,
  music: Music,
  star: Star,
  home: Home,
  map: MapPin
};

export default function WelcomeSlider({ slides }: WelcomeSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1));
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? slides.length - 1 : prevIndex - 1));
  }, [slides.length]);

  useEffect(() => {
    if (!isPaused && slides.length > 1) {
      const interval = setInterval(nextSlide, 5000);
      return () => clearInterval(interval);
    }
  }, [isPaused, nextSlide, slides.length]);

  if (!slides || slides.length === 0) {
    return null;
  }

  return (
    <div 
      className="relative w-full overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div 
        className="flex transition-transform duration-500 ease-in-out" 
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide) => {
          const IconComponent = iconMap[slide.icon] || Info;
          return (
            <div
              key={slide.id}
              className="relative isolate w-full min-h-[300px] flex-shrink-0 overflow-hidden rounded-3xl bg-transparent"
            >
              {slide.image_url && (
                <div className="absolute inset-0 z-0">
                  <ResilientImage
                    src={slide.image_url}
                    alt={`Imagen de ${slide.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="absolute inset-0 z-10 bg-gradient-to-b from-slate-950/60 to-slate-950/75" />
              <div className="relative z-20 flex min-h-[300px] w-full flex-col items-center justify-center px-14 pt-6 pb-16 text-center sm:px-16 md:px-20">
                <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center rounded-2xl bg-white/10 border border-white/20 shadow-sm">
                  <IconComponent className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-white font-bold text-2xl md:text-3xl mb-3 drop-shadow-md">{slide.title}</h2>
                <p className="text-white/90 max-w-lg mx-auto mb-6 text-base md:text-lg leading-relaxed">{slide.description}</p>
                <Link 
                  href={slide.link_url}
                  className="inline-block px-8 py-3 rounded-full border-2 border-white/40 bg-white/20 text-white font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300 shadow-md hover:scale-105 active:scale-95 mb-2"
                >
                  {slide.link_text}
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {slides.length > 1 && (
        <>
          <button 
            onClick={prevSlide}
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/25 text-white hover:bg-black/50 transition-all z-10 backdrop-blur-xs"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <button 
            onClick={nextSlide}
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/25 text-white hover:bg-black/50 transition-all z-10 backdrop-blur-xs"
            aria-label="Siguiente"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>
          <div className="absolute bottom-4 left-0 right-0 flex justify-center items-center gap-2 z-10">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex
                    ? 'w-7 h-2 bg-white shadow-sm'
                    : 'w-2 h-2 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Ir a diapositiva ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
