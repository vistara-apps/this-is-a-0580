import React from 'react';
import { Lock, Palette, Type, Move, Sliders } from 'lucide-react';

const CustomizationPanel = ({ customizations, onChange, isProUser, onUpgradeClick }) => {
  const fontOptions = [
    'Inter', 'Arial', 'Helvetica', 'Georgia', 'Times New Roman', 
    'Courier New', 'Verdana', 'Impact', 'Comic Sans MS'
  ];

  const colorPresets = [
    '#ffffff', '#000000', '#ff6b6b', '#4ecdc4', '#45b7d1', 
    '#96ceb4', '#fcea2b', '#ff9ff3', '#54a0ff', '#5f27cd'
  ];

  const CustomizationGroup = ({ title, icon: Icon, children, isPro = false }) => (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon className="w-4 h-4 text-gray-400" />
          <h4 className="text-sm font-semibold text-white">{title}</h4>
        </div>
        {isPro && !isProUser && (
          <button
            onClick={onUpgradeClick}
            className="flex items-center space-x-1 px-2 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-xs text-black font-bold rounded"
          >
            <Lock className="w-3 h-3" />
            <span>PRO</span>
          </button>
        )}
      </div>
      <div className={isPro && !isProUser ? 'opacity-50 pointer-events-none' : ''}>
        {children}
      </div>
    </div>
  );

  const Slider = ({ label, value, onChange, min, max, step = 1, unit = '' }) => (
    <div className="mb-4">
      <div className="flex justify-between mb-2">
        <label className="text-sm text-gray-300">{label}</label>
        <span className="text-sm text-gray-400">{value}{unit}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
      />
    </div>
  );

  return (
    <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2">
      {/* Typography */}
      <CustomizationGroup title="Typography" icon={Type}>
        <Slider
          label="Font Size"
          value={customizations.fontSize}
          onChange={(value) => onChange('fontSize', value)}
          min={12}
          max={120}
          unit="px"
        />
        
        <div className="mb-4">
          <label className="block text-sm text-gray-300 mb-2">Font Family</label>
          <select
            value={customizations.fontFamily}
            onChange={(e) => onChange('fontFamily', e.target.value)}
            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {fontOptions.map(font => (
              <option key={font} value={font} className="bg-gray-800">{font}</option>
            ))}
          </select>
        </div>

        <Slider
          label="Letter Spacing"
          value={customizations.letterSpacing}
          onChange={(value) => onChange('letterSpacing', value)}
          min={-5}
          max={20}
          unit="px"
        />

        <Slider
          label="Line Height"
          value={customizations.lineHeight}
          onChange={(value) => onChange('lineHeight', value)}
          min={0.8}
          max={2}
          step={0.1}
        />
      </CustomizationGroup>

      {/* Colors */}
      <CustomizationGroup title="Colors" icon={Palette}>
        <div className="mb-4">
          <label className="block text-sm text-gray-300 mb-2">Text Color</label>
          <div className="flex space-x-2 mb-2">
            {colorPresets.map(color => (
              <button
                key={color}
                onClick={() => onChange('color', color)}
                className={`w-8 h-8 rounded border-2 ${
                  customizations.color === color ? 'border-white' : 'border-gray-600'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <input
            type="color"
            value={customizations.color}
            onChange={(e) => onChange('color', e.target.value)}
            className="w-full h-10 rounded border border-white/20"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm text-gray-300 mb-2">Background Color</label>
          <input
            type="color"
            value={customizations.backgroundColor}
            onChange={(e) => onChange('backgroundColor', e.target.value)}
            className="w-full h-10 rounded border border-white/20"
          />
        </div>
      </CustomizationGroup>

      {/* Transform */}
      <CustomizationGroup title="Transform" icon={Move} isPro>
        <Slider
          label="Rotation"
          value={customizations.rotation}
          onChange={(value) => onChange('rotation', value)}
          min={-180}
          max={180}
          unit="°"
        />

        <Slider
          label="Scale"
          value={customizations.scale}
          onChange={(value) => onChange('scale', value)}
          min={0.5}
          max={2}
          step={0.1}
        />
      </CustomizationGroup>

      {/* Effects */}
      <CustomizationGroup title="Effects" icon={Sliders} isPro>
        <Slider
          label="Blur"
          value={customizations.blur}
          onChange={(value) => onChange('blur', value)}
          min={0}
          max={10}
          unit="px"
        />

        <Slider
          label="Brightness"
          value={customizations.brightness}
          onChange={(value) => onChange('brightness', value)}
          min={50}
          max={150}
          unit="%"
        />

        <Slider
          label="Contrast"
          value={customizations.contrast}
          onChange={(value) => onChange('contrast', value)}
          min={50}
          max={150}
          unit="%"
        />

        <Slider
          label="Saturation"
          value={customizations.saturation}
          onChange={(value) => onChange('saturation', value)}
          min={0}
          max={200}
          unit="%"
        />
      </CustomizationGroup>
    </div>
  );
};

export default CustomizationPanel;