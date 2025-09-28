import React from 'react';
import { Type } from 'lucide-react';

const TextInput = ({ value, onChange, placeholder = "Enter your text here..." }) => {
  return (
    <div className="space-y-3">
      <div className="relative">
        <Type className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
          rows={4}
          maxLength={200}
        />
      </div>
      <div className="flex justify-between text-sm text-gray-400">
        <span>Start typing to see your art come to life</span>
        <span>{value.length}/200</span>
      </div>
    </div>
  );
};

export default TextInput;