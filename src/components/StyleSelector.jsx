import React from 'react';
import { Lock } from 'lucide-react';

const StyleSelector = ({ styles, selectedStyle, onStyleSelect, isProUser }) => {
  return (
    <div className="grid grid-cols-2 gap-3">
      {styles.map((style) => {
        const isLocked = style.isPro && !isProUser;
        
        return (
          <button
            key={style.id}
            onClick={() => !isLocked && onStyleSelect(style)}
            disabled={isLocked}
            className={`
              relative p-4 rounded-lg border-2 transition-all duration-200
              ${selectedStyle.id === style.id 
                ? 'border-primary bg-primary/20' 
                : 'border-white/20 bg-white/5 hover:border-white/40'
              }
              ${isLocked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:scale-105'}
            `}
          >
            <div 
              className="w-full h-16 rounded mb-2 flex items-center justify-center text-white font-bold text-sm"
              style={{ background: style.preview }}
            >
              {style.name.slice(0, 3)}
            </div>
            <div className="text-white text-sm font-medium">{style.name}</div>
            
            {isLocked && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg">
                <Lock className="w-6 h-6 text-white" />
              </div>
            )}
            
            {style.isPro && (
              <div className="absolute top-2 right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-xs px-2 py-1 rounded text-black font-bold">
                PRO
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default StyleSelector;