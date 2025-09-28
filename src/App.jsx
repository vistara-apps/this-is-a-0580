import React, { useState, useRef } from 'react';
import AppShell from './components/AppShell';
import TextInput from './components/TextInput';
import StyleSelector from './components/StyleSelector';
import ArtCanvas from './components/ArtCanvas';
import CustomizationPanel from './components/CustomizationPanel';
import ExportButton from './components/ExportButton';
import TemplateSelector from './components/TemplateSelector';
import SubscriptionModal from './components/SubscriptionModal';
import { artStyles } from './data/artStyles';

function App() {
  const [text, setText] = useState('WordArtistry');
  const [selectedStyle, setSelectedStyle] = useState(artStyles[0]);
  const [customizations, setCustomizations] = useState({
    fontSize: 48,
    fontFamily: 'Inter',
    color: '#ffffff',
    backgroundColor: '#1a1a2e',
    textAlign: 'center',
    letterSpacing: 0,
    lineHeight: 1.2,
    rotation: 0,
    scale: 1,
    blur: 0,
    brightness: 100,
    contrast: 100,
    saturation: 100
  });
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [isProUser, setIsProUser] = useState(false);
  const artCanvasRef = useRef(null);

  const handleStyleSelect = (style) => {
    setSelectedStyle(style);
    // Apply style's default customizations
    setCustomizations(prev => ({
      ...prev,
      ...style.defaultSettings
    }));
  };

  const handleCustomizationChange = (key, value) => {
    setCustomizations(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleTemplateSelect = (template) => {
    setText(template.text);
    setSelectedStyle(template.style);
    setCustomizations(prev => ({
      ...prev,
      ...template.customizations
    }));
  };

  return (
    <AppShell>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Hero Section */}
        <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
              Word<span className="gradient-text">Artistry</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
              Transform your words into stunning visual art pieces for personal use, social media, and marketing.
            </p>
            {!isProUser && (
              <button
                onClick={() => setShowSubscriptionModal(true)}
                className="mt-6 px-6 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:scale-105 transition-transform duration-200"
              >
                Upgrade to Pro
              </button>
            )}
          </div>

          {/* Main App Interface */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Left Panel - Controls */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4 sm:p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Text Input</h3>
                <TextInput
                  value={text}
                  onChange={setText}
                  placeholder="Enter your text here..."
                />
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4 sm:p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Art Styles</h3>
                <StyleSelector
                  styles={artStyles}
                  selectedStyle={selectedStyle}
                  onStyleSelect={handleStyleSelect}
                  isProUser={isProUser}
                />
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4 sm:p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Templates</h3>
                <TemplateSelector
                  onTemplateSelect={handleTemplateSelect}
                  isProUser={isProUser}
                />
              </div>
            </div>

            {/* Center Panel - Art Canvas */}
            <div className="lg:col-span-1">
              <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4 sm:p-6 h-full">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold text-white">Your Art</h3>
                  <ExportButton
                    canvasRef={artCanvasRef}
                    filename={`wordartistry-${Date.now()}`}
                    isProUser={isProUser}
                    onUpgradeClick={() => setShowSubscriptionModal(true)}
                  />
                </div>
                <ArtCanvas
                  ref={artCanvasRef}
                  text={text}
                  style={selectedStyle}
                  customizations={customizations}
                />
              </div>
            </div>

            {/* Right Panel - Customization */}
            <div className="lg:col-span-1">
              <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4 sm:p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Customize</h3>
                <CustomizationPanel
                  customizations={customizations}
                  onChange={handleCustomizationChange}
                  isProUser={isProUser}
                  onUpgradeClick={() => setShowSubscriptionModal(true)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Subscription Modal */}
        {showSubscriptionModal && (
          <SubscriptionModal
            onClose={() => setShowSubscriptionModal(false)}
            onUpgrade={() => {
              setIsProUser(true);
              setShowSubscriptionModal(false);
            }}
          />
        )}
      </div>
    </AppShell>
  );
}

export default App;