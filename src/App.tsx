/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Technology } from './components/Technology';
import { Certificate } from './components/Certificate';
import { Contact } from './components/Contact';
import { SpotifyPlayer } from './components/SpotifyPlayer';

export default function App() {
  return (
    <div className="min-h-screen transition-colors duration-500">
      <Navbar />
      <main>
        <Hero />
        <Technology />
        <Certificate />
        <Contact />
      </main>
      
      {/* Footer */}
      <footer className="py-12 px-6 border-t border-gray-100 dark:border-white/5 text-center">
        <p className="text-sm opacity-50">
          © {new Date().getFullYear()} Irfan's Portfolio. Built with React & GSAP.
        </p>
      </footer>

      {/* Floating Widgets */}
      <SpotifyPlayer />
    </div>
  );
}
