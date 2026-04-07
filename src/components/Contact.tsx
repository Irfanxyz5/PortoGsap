import React from 'react';
import { Instagram, Github, Send } from 'lucide-react';
import { cn } from '../lib/utils';

const socials = [
  {
    name: 'Instagram',
    icon: Instagram,
    href: 'https://instagram.com',
    color: 'hover:bg-[#E1306C]',
    username: '@irfan_dev',
  },
  {
    name: 'GitHub',
    icon: Github,
    href: 'https://github.com',
    color: 'hover:bg-[#333]',
    username: 'irfan-dev',
  },
  {
    name: 'Telegram',
    icon: Send,
    href: 'https://t.me',
    color: 'hover:bg-[#0088cc]',
    username: '@irfan_dev',
  },
];

export const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Let's <span className="text-purple-500">Connect</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Ready to start a project or just want to say hi? Reach out to me on any of these platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'group p-10 rounded-3xl border border-gray-100 dark:border-white/10 transition-all duration-500 flex flex-col items-center gap-6',
                social.color,
                'hover:text-white hover:border-transparent hover:-translate-y-2'
              )}
            >
              <div className="p-5 rounded-2xl bg-gray-50 dark:bg-white/5 group-hover:bg-white/20 transition-colors">
                <social.icon size={32} />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold mb-1">{social.name}</h3>
                <p className="text-sm opacity-60 group-hover:opacity-100 transition-opacity">
                  {social.username}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
