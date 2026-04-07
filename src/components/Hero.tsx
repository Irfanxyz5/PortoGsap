import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from('.hero-image', {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      })
      .from('.hero-text > *', {
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
      }, '-=0.5');
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={heroRef} className="min-h-screen flex items-center pt-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="hero-image order-2 md:order-1 flex justify-center">
          <div className="relative w-full max-w-[400px] aspect-square rounded-3xl overflow-hidden border-8 border-white dark:border-white/10 shadow-2xl">
            <img
              src="https://picsum.photos/seed/irfan/800/800"
              alt="Irfan"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-purple-500/20 to-transparent" />
          </div>
        </div>

        <div className="hero-text order-1 md:order-2 space-y-6">
          <div className="inline-block px-4 py-2 rounded-full bg-purple-500/10 text-purple-500 font-medium text-sm">
            Full Stack Developer
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
            Hi, I'm <span className="text-purple-500">Irfan</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-lg">
            A passionate developer with 10+ years of experience in building digital products. 
            I specialize in creating clean, elegant, and high-performance web applications.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#contact"
              className="px-8 py-4 rounded-2xl bg-purple-500 text-white font-bold hover:bg-purple-600 transition-all hover:scale-105 flex items-center gap-2 shadow-lg shadow-purple-500/25"
            >
              Contact Me <ArrowRight size={20} />
            </a>
            <a
              href="#technology"
              className="px-8 py-4 rounded-2xl border border-gray-200 dark:border-white/10 font-bold hover:bg-gray-50 dark:hover:bg-white/5 transition-all"
            >
              My Skills
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
