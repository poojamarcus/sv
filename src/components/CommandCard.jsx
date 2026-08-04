import React from 'react';
import { ShieldAlert, Zap, Clock } from 'lucide-react';

export default function CommandCard({ command, confidence }) {
  const isDetected = command && command !== 'Waiting...' && command !== 'No Hand Detected' && command !== 'No Hand';
  
  return (
    <div className={`p-6 rounded-2xl border transition-all duration-300 shadow-soft ${
      isDetected 
        ? 'bg-blue-50/50 border-blue-200' 
        : 'bg-customGray-light border-slate-200'
    }`}>
      <h3 className="text-xs uppercase tracking-wider text-slate-500 font-bold mb-3 flex items-center">
        <Zap size={14} className={`mr-1.5 ${isDetected ? 'text-accent' : 'text-slate-400'}`} />
        Real-Time Output
      </h3>
      
      <div className="space-y-4">
        {/* Command status */}
        <div>
          <span className="text-xs font-semibold text-slate-400 block mb-0.5">Detected Command</span>
          <div className={`font-sans font-extrabold text-2xl tracking-tight leading-tight ${
            isDetected ? 'text-primary' : 'text-slate-500 animate-pulse'
          }`}>
            {command}
          </div>
        </div>

        {/* Confidence rating */}
        <div>
          <span className="text-xs font-semibold text-slate-400 block mb-0.5">Confidence</span>
          <div className="flex items-center space-x-2">
            <span className={`font-sans font-extrabold text-2xl ${
              isDetected ? 'text-slate-800' : 'text-slate-400'
            }`}>
              {isDetected && confidence > 0 ? `${confidence}%` : '--'}
            </span>
            {isDetected && (
              <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${
                confidence >= 90 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-amber-100 text-amber-700'
              }`}>
                {confidence >= 90 ? 'High' : 'Moderate'}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
