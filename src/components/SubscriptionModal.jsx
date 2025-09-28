import React from 'react';
import { X, Check, Star, Zap, Crown } from 'lucide-react';

const SubscriptionModal = ({ onClose, onUpgrade }) => {
  const features = {
    free: [
      'Basic art styles',
      'PNG export',
      'Text customization',
      'Standard resolution'
    ],
    pro: [
      'All premium styles',
      'High-resolution exports',
      'JPG & PNG formats',
      'Advanced effects',
      'Social sharing',
      'Template library',
      'Priority support',
      'Commercial license'
    ]
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <div>
            <h2 className="text-2xl font-bold text-white">Upgrade to Pro</h2>
            <p className="text-gray-400">Unlock unlimited creativity</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        {/* Pricing Cards */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Free Plan */}
            <div className="bg-white/5 rounded-lg p-6 border border-white/20">
              <div className="text-center mb-6">
                <Star className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Free</h3>
                <div className="text-3xl font-bold text-white">$0</div>
                <div className="text-gray-400">forever</div>
              </div>
              
              <ul className="space-y-3 mb-6">
                {features.free.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button
                onClick={onClose}
                className="w-full py-3 px-4 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
              >
                Current Plan
              </button>
            </div>

            {/* Pro Plan */}
            <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg p-6 border border-primary/50 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <div className="bg-gradient-to-r from-primary to-accent px-4 py-1 rounded-full text-sm font-bold text-white">
                  MOST POPULAR
                </div>
              </div>
              
              <div className="text-center mb-6">
                <Crown className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
                <div className="text-3xl font-bold text-white">$5</div>
                <div className="text-gray-400">per month</div>
              </div>
              
              <ul className="space-y-3 mb-6">
                {features.pro.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button
                onClick={onUpgrade}
                className="w-full py-3 px-4 bg-gradient-to-r from-primary to-accent hover:from-primary/80 hover:to-accent/80 text-white rounded-lg transition-all transform hover:scale-105"
              >
                <Zap className="w-5 h-5 inline mr-2" />
                Upgrade Now
              </button>
            </div>
          </div>

          {/* Features Comparison */}
          <div className="mt-8 text-center">
            <h4 className="text-lg font-semibold text-white mb-4">Why choose Pro?</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white/5 rounded-lg p-4">
                <Zap className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <h5 className="font-semibold text-white mb-1">Unlimited Styles</h5>
                <p className="text-sm text-gray-400">Access to all premium art styles and effects</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <Crown className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <h5 className="font-semibold text-white mb-1">High Quality</h5>
                <p className="text-sm text-gray-400">Export in high resolution for professional use</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <Star className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <h5 className="font-semibold text-white mb-1">Priority Support</h5>
                <p className="text-sm text-gray-400">Get help when you need it most</p>
              </div>
            </div>
          </div>

          {/* Money Back Guarantee */}
          <div className="mt-6 text-center text-sm text-gray-400">
            30-day money back guarantee • Cancel anytime • No hidden fees
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionModal;