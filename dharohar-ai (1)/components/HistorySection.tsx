
import React from 'react';
import { RestorationResult } from '../types';
import { Clock, ExternalLink } from 'lucide-react';

interface HistorySectionProps {
  history: RestorationResult[];
  onSelect: (result: RestorationResult) => void;
}

const HistorySection: React.FC<HistorySectionProps> = ({ history, onSelect }) => {
  if (history.length === 0) return null;

  return (
    <div className="mt-12 space-y-6">
      <div className="flex items-center gap-2 text-slate-400">
        <Clock className="w-4 h-4" />
        <h4 className="text-sm font-bold uppercase tracking-widest">Recent Restorations</h4>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {history.map((item) => (
          <div 
            key={item.id}
            onClick={() => onSelect(item)}
            className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer border border-white/5 hover:border-amber-500/50 transition-all"
          >
            <img 
              src={item.restoredUrl} 
              alt={item.architecturalStyle} 
              className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <ExternalLink className="w-6 h-6 text-amber-500" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-[10px] text-white font-bold truncate">{item.architecturalStyle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistorySection;
