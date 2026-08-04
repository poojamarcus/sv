import React from 'react';
import { Hand, Volume2 } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="bg-primary text-white border-b-4 border-accent shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-white p-2 rounded-lg text-primary flex items-center justify-center">
            <Hand size={24} className="stroke-[2.5]" />
          </div>
          <div>
            <h1 className="font-sans font-extrabold text-xl tracking-tight leading-none">
              SILENT VOICE
            </h1>
            <p className="text-xs text-blue-200 mt-1 uppercase tracking-wider font-semibold">
              Gesture translation system
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 text-xs font-medium bg-primary-dark border border-blue-900/50 rounded-full px-3 py-1.5 text-blue-100">
          <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
          <span>Industrial Mode Active</span>
          <Volume2 size={14} className="ml-1 text-accent" />
        </div>
      </div>
    </header>
  );
}
