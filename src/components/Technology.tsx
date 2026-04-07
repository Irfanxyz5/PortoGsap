import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: 'Javascript', percentage: 70, color: 'bg-yellow-400' },
  { name: 'Design', percentage: 40, color: 'bg-pink-500' },
  { name: 'Prompt Engineer', percentage: 95, color: 'bg-blue-500' },
  { name: 'Supabase', percentage: 40, color: 'bg-emerald-500' },
];

export const Technology = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skill-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
      });

      gsap.from('.progress-bar', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        width: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: 'power4.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="technology" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-12 text-center">
          Technology <span className="text-purple-500">Stack</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="skill-card group relative p-8 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/10 overflow-hidden"
            >
              <div className="relative z-10">
                <h3 className="text-xl font-semibold mb-4">{skill.name}</h3>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-3xl font-display font-bold">{skill.percentage}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={cn('progress-bar h-full rounded-full', skill.color)}
                    style={{ width: `${skill.percentage}%` }}
                  />
                </div>
              </div>
              
              {/* Hover effect background */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
