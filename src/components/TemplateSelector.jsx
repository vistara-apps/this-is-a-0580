import React from 'react';
import { Lock, Sparkles } from 'lucide-react';

const TemplateSelector = ({ onTemplateSelect, isProUser }) => {
  const templates = [
    {
      id: 1,
      name: 'Neon Glow',
      text: 'NEON',
      preview: 'linear-gradient(45deg, #ff006e, #8338ec)',
      isPro: false,
      style: { id: 'neon', name: 'Neon' },
      customizations: {
        fontSize: 64,
        color: '#ff006e',
        backgroundColor: '#0d1b2a'
      }
    },
    {
      id: 2,
      name: 'Vintage',
      text: 'RETRO',
      preview: 'linear-gradient(45deg, #d4a574, #8b4513)',
      isPro: false,
      style: { id: 'vintage', name: 'Vintage' },
      customizations: {
        fontSize: 48,
        color: '#d4a574',
        backgroundColor: '#2c1810'
      }
    },
    {
      id: 3,
      name: 'Galaxy',
      text: 'SPACE',
      preview: 'linear-gradient(45deg, #667eea, #764ba2)',
      isPro: true,
      style: { id: 'galaxy', name: 'Galaxy' },
      customizations: {
        fontSize: 56,
        color: '#ffffff',
        backgroundColor: '#1a1a2e'
      }
    },
    {
      id: 4,
      name: 'Fire',
      text: 'FLAME',
      preview: 'linear-gradient(45deg, #ff9a00, #ff0000)',
      isPro: true,
      style: { id: 'fire', name: 'Fire' },
      customizations: {
        fontSize: 60,
        color: '#ff9a00',
        backgroundColor: '#2d1b00'
      }
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {templates.map((template) => {
        const isLocked = template.isPro && !isProUser;
        
        return (
          <button
            key={template.id}
            onClick={() => !isLocked && onTemplateSelect(template)}
            disabled={isLocked}
            className={`
              relative p-3 rounded-lg border transition-all duration-200
              ${isLocked 
                ? 'border-gray-600 bg-gray-800/50 opacity-50 cursor-not-allowed' 
                : 'border-white/20 bg-white/5 hover:border-white/40 hover:scale-105 cursor-pointer'
              }
            `}
          >
            <div 
              className="w-full h-12 rounded mb-2 flex items-center justify-center text-white font-bold text-xs"
              style={{ background: template.preview }}
            >
              {template.text}
            </div>
            
            <div className="text-white text-xs font-medium">{template.name}</div>
            
            {isLocked && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg">
                <Lock className="w-5 h-5 text-white" />
              </div>
            )}
            
            {template.isPro && (
              <div className="absolute top-1 right-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-xs px-1.5 py-0.5 rounded text-black font-bold">
                PRO
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default TemplateSelector;