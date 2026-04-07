import React, { useState } from 'react';
import { Music, X, ChevronUp, ChevronDown, Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import { cn } from '../lib/utils';

export const SpotifyPlayer = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  if (!isVisible) {
    return (
      <button
        onClick={() => setIsVisible(true)}
        className="fixed bottom-8 left-8 z-50 p-4 rounded-full bg-emerald-500 text-white shadow-2xl hover:scale-110 transition-transform animate-float"
      >
        <Music size={24} />
      </button>
    );
  }

  return (
    <div
      className={cn(
        'fixed bottom-8 left-8 z-50 w-72 bg-white dark:bg-[#121212] rounded-2xl shadow-2xl border border-gray-100 dark:border-white/10 transition-all duration-500',
        isMinimized ? 'h-16 overflow-hidden' : 'h-auto'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
            <Music size={12} className="text-white" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider opacity-60">Spotify</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1 hover:bg-gray-100 dark:hover:bg-white/10 rounded"
          >
            {isMinimized ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          <button
            onClick={() => setIsVisible(false)}
            className="p-1 hover:bg-gray-100 dark:hover:bg-white/10 rounded"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Content */}
      {!isMinimized && (
        <div className="p-4 space-y-4">
          <div className="flex gap-4">
            <img
              src="https://picsum.photos/seed/album/200/200"
              alt="Album Art"
              className="w-20 h-20 rounded-lg shadow-lg"
              referrerPolicy="no-referrer"
            />
            <div className="flex-1 min-w-0">
              <h4 className="font-bold truncate">Midnight City</h4>
              <p className="text-sm opacity-60 truncate">M83</p>
              <div className="mt-2 flex items-center gap-1">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-[10px] text-emerald-500 font-bold uppercase">Now Playing</span>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-3">
            <div className="h-1 w-full bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
              <div className="h-full w-1/3 bg-emerald-500 rounded-full" />
            </div>
            <div className="flex items-center justify-center gap-6">
              <button className="opacity-60 hover:opacity-100 transition-opacity">
                <SkipBack size={20} fill="currentColor" />
              </button>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-10 h-10 rounded-full bg-black dark:bg-white flex items-center justify-center text-white dark:text-black hover:scale-105 transition-transform"
              >
                {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
              </button>
              <button className="opacity-60 hover:opacity-100 transition-opacity">
                <SkipForward size={20} fill="currentColor" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Minimized View */}
      {isMinimized && (
        <div className="px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="https://picsum.photos/seed/album/200/200"
              alt="Album Art"
              className="w-8 h-8 rounded shadow"
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0">
              <h4 className="text-xs font-bold truncate">Midnight City</h4>
            </div>
          </div>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full"
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          </button>
        </div>
      )}
    </div>
  );
};
