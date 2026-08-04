import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-slate-50 border-t border-slate-200 mt-12 py-6">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-xs text-slate-500 font-medium">
          Silent Voice &bull; Industrial Communication Assistant Prototype
        </p>
        <p className="text-xs text-slate-400 mt-1">
          Designed for noisy environments using browser WebRTC, Google MediaPipe Hands, and Web Speech APIs. &copy; {currentYear}
        </p>
      </div>
    </footer>
  );
}
