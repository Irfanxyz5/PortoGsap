import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { cn } from '../lib/utils';

const certificates = [
  { id: 1, title: 'Full Stack Web Development', issuer: 'Google', image: 'https://picsum.photos/seed/cert1/800/600' },
  { id: 2, title: 'UI/UX Design Specialist', issuer: 'Adobe', image: 'https://picsum.photos/seed/cert2/800/600' },
  { id: 3, title: 'Advanced Prompt Engineering', issuer: 'OpenAI', image: 'https://picsum.photos/seed/cert3/800/600' },
  { id: 4, title: 'Database Management', issuer: 'Supabase', image: 'https://picsum.photos/seed/cert4/800/600' },
  { id: 5, title: 'React Masterclass', issuer: 'Meta', image: 'https://picsum.photos/seed/cert5/800/600' },
];

export const Certificate = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [focusedImage, setFocusedImage] = useState<string | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % certificates.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
  };

  useEffect(() => {
    autoPlayRef.current = setInterval(next, 5000);
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, []);

  useEffect(() => {
    if (sliderRef.current) {
      gsap.to(sliderRef.current, {
        x: `-${currentIndex * 100}%`,
        duration: 1,
        ease: 'power3.inOut',
      });
    }
  }, [currentIndex]);

  return (
    <section id="certificate" className="py-24 bg-gray-50/50 dark:bg-white/2 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-16 text-center">
          My <span className="text-purple-500">Certificates</span>
        </h2>

        <div className="relative group">
          <div className="overflow-hidden rounded-3xl">
            <div ref={sliderRef} className="flex transition-transform duration-1000 ease-in-out">
              {certificates.map((cert) => (
                <div key={cert.id} className="min-w-full p-4">
                  <div 
                    onClick={() => setFocusedImage(cert.image)}
                    className="relative aspect-video rounded-2xl overflow-hidden cursor-pointer group/item"
                  >
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover/item:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/item:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="bg-white/20 backdrop-blur-md p-4 rounded-full">
                        <Maximize2 className="text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                      <h3 className="text-2xl font-bold text-white">{cert.title}</h3>
                      <p className="text-white/70">{cert.issuer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/20"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/20"
          >
            <ChevronRight size={24} />
          </button>

          {/* Pagination */}
          <div className="flex justify-center gap-2 mt-8">
            {certificates.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-500',
                  currentIndex === idx ? 'w-8 bg-purple-500' : 'w-2 bg-gray-300 dark:bg-white/20'
                )}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {focusedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-12"
          onClick={() => setFocusedImage(null)}
        >
          <img 
            src={focusedImage} 
            className="max-w-full max-h-full rounded-lg shadow-2xl" 
            alt="Focused Certificate"
            referrerPolicy="no-referrer"
          />
          <button className="absolute top-8 right-8 text-white p-2 hover:bg-white/10 rounded-full">
            <X size={32} />
          </button>
        </div>
      )}
    </section>
  );
};
