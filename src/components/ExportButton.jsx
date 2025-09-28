import React, { useState } from 'react';
import { Download, Share2, Image, Lock } from 'lucide-react';
import html2canvas from 'html2canvas';

const ExportButton = ({ canvasRef, filename, isProUser, onUpgradeClick }) => {
  const [isExporting, setIsExporting] = useState(false);

  const exportAsImage = async (format = 'png') => {
    if (!canvasRef.current) return;
    
    setIsExporting(true);
    try {
      const canvas = await html2canvas(canvasRef.current, {
        backgroundColor: null,
        scale: 2, // Higher quality
        logging: false,
        useCORS: true
      });
      
      const link = document.createElement('a');
      link.download = `${filename}.${format}`;
      link.href = canvas.toDataURL(`image/${format}`);
      link.click();
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const shareToSocial = async () => {
    if (!isProUser) {
      onUpgradeClick();
      return;
    }

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Check out my WordArtistry creation!',
          text: 'I created this amazing text art with WordArtistry',
          url: window.location.href
        });
      } catch (error) {
        console.log('Share cancelled or failed');
      }
    } else {
      // Fallback for browsers without Web Share API
      const url = encodeURIComponent(window.location.href);
      const text = encodeURIComponent('Check out my WordArtistry creation!');
      window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
    }
  };

  return (
    <div className="flex space-x-2">
      {/* PNG Export */}
      <button
        onClick={() => exportAsImage('png')}
        disabled={isExporting}
        className="flex items-center space-x-2 px-3 py-2 bg-primary hover:bg-primary/80 text-white rounded-lg transition-colors disabled:opacity-50"
      >
        {isExporting ? (
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <Download className="w-4 h-4" />
        )}
        <span className="hidden sm:inline">PNG</span>
      </button>

      {/* JPG Export */}
      <button
        onClick={() => exportAsImage('jpeg')}
        disabled={isExporting || !isProUser}
        className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
          isProUser 
            ? 'bg-accent hover:bg-accent/80 text-white'
            : 'bg-gray-600 text-gray-400 cursor-not-allowed'
        }`}
      >
        {!isProUser && <Lock className="w-4 h-4" />}
        <Image className="w-4 h-4" />
        <span className="hidden sm:inline">JPG</span>
      </button>

      {/* Share */}
      <button
        onClick={shareToSocial}
        className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
          isProUser
            ? 'bg-purple-600 hover:bg-purple-700 text-white'
            : 'bg-gray-600 text-gray-400 cursor-not-allowed'
        }`}
      >
        {!isProUser && <Lock className="w-4 h-4" />}
        <Share2 className="w-4 h-4" />
        <span className="hidden sm:inline">Share</span>
      </button>
    </div>
  );
};

export default ExportButton;