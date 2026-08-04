import React from 'react';

const GESTURES = [
  { emoji: '👍', command: 'Start Machine', description: 'Thumb Extended Upward' },
  { emoji: '✋', command: 'Stop Machine', description: 'Open Palm' },
  { emoji: '✌', command: 'Need Assistance', description: 'Index & Middle Folded Excl.' },
  { emoji: '👊', command: 'Emergency Stop', description: 'Closed Fist' },
  { emoji: '☝', command: 'Material Required', description: 'Index Extended Upward' },
];

export default function SupportedGestures() {
  return (
    <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-soft">
      <h3 className="text-lg font-bold text-primary mb-4 flex items-center">
        <span className="inline-block w-2.5 h-2.5 bg-accent rounded-full mr-2"></span>
        Supported Gestures & Commands
      </h3>
      
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {GESTURES.map((item, index) => (
          <div 
            key={index} 
            className="bg-customGray-light border border-slate-100 p-4 rounded-xl flex flex-col items-center text-center shadow-sm hover:border-blue-200 transition-colors duration-200"
          >
            <span className="text-4xl mb-2" role="img" aria-label={item.command}>
              {item.emoji}
            </span>
            <h4 className="font-extrabold text-sm text-slate-800 leading-tight">
              {item.command}
            </h4>
            <p className="text-xs text-slate-500 mt-1 tracking-tight font-medium">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
