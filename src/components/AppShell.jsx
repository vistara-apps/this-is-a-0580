import React from 'react';
import { Palette, Sparkles, Star } from 'lucide-react';

const AppShell = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/20 bg-black/20 backdrop-blur-lg">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-primary to-accent rounded-lg">
                <Palette className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">WordArtistry</span>
            </div>
            <nav className="hidden sm:flex items-center space-x-6">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Features</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Gallery</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Pricing</a>
              <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-lg hover:scale-105 transition-transform">
                <Star className="w-4 h-4" />
                <span>Pro</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/20 bg-black/20 backdrop-blur-lg mt-16">
        <div className="container mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-gradient-to-r from-primary to-accent rounded-lg">
                  <Palette className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">WordArtistry</span>
              </div>
              <p className="text-gray-400">
                Transform your words into stunning visual art pieces.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Text to Art Conversion</li>
                <li>Multiple Art Styles</li>
                <li>Customization Tools</li>
                <li>Export & Sharing</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 WordArtistry. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AppShell;