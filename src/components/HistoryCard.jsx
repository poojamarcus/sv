import React from 'react';
import { History, Clock } from 'lucide-react';

export default function HistoryCard({ lastCommand, lastTime }) {
  const hasHistory = !!lastCommand;

  return (
    <div className="bg-customGray-light border border-slate-200 p-6 rounded-2xl shadow-soft">
      <h3 className="text-xs uppercase tracking-wider text-slate-500 font-bold mb-3 flex items-center">
        <History size={14} className="mr-1.5 text-slate-400" />
        Logged Session History
      </h3>

      <div className="space-y-4">
        {/* Last Command */}
        <div>
          <span className="text-xs font-semibold text-slate-400 block mb-0.5">Last Command</span>
          <div className={`font-sans font-bold text-lg leading-tight ${
            hasHistory ? 'text-slate-800' : 'text-slate-400 italic font-normal text-sm'
          }`}>
            {hasHistory ? lastCommand : 'No commands logged in this session.'}
          </div>
        </div>

        {/* Timestamp */}
        {hasHistory && (
          <div>
            <div className="flex items-center space-x-1 text-slate-400">
              <Clock size={12} />
              <span className="text-xs font-semibold">Detected Time</span>
            </div>
            <div className="font-sans font-semibold text-sm text-slate-600 mt-0.5">
              {lastTime}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
