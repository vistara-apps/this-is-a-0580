import React, { forwardRef, useEffect, useRef } from 'react';

const ArtCanvas = forwardRef(({ text, style, customizations }, ref) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (ref) {
      ref.current = canvasRef.current;
    }
  }, [ref]);

  const getTransformStyle = () => {
    const { rotation, scale, blur, brightness, contrast, saturation } = customizations;
    
    return {
      transform: `rotate(${rotation}deg) scale(${scale})`,
      filter: `blur(${blur}px) brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`,
      transition: 'all 0.3s ease'
    };
  };

  const getTextStyle = () => {
    const { fontSize, fontFamily, color, textAlign, letterSpacing, lineHeight } = customizations;
    
    return {
      fontSize: `${fontSize}px`,
      fontFamily,
      color,
      textAlign,
      letterSpacing: `${letterSpacing}px`,
      lineHeight,
      ...getTransformStyle()
    };
  };

  const getBackgroundStyle = () => {
    if (style.gradient) {
      return { background: style.gradient };
    }
    return { backgroundColor: customizations.backgroundColor };
  };

  return (
    <div className="w-full">
      <div 
        ref={canvasRef}
        className="art-canvas w-full min-h-[300px] sm:min-h-[400px] rounded-lg overflow-hidden relative"
        style={getBackgroundStyle()}
      >
        {/* Background Effects */}
        {style.backgroundEffects && (
          <div className="absolute inset-0">
            {style.backgroundEffects.includes('particles') && (
              <div className="absolute inset-0">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-2 h-2 bg-white/20 rounded-full animate-pulse"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 3}s`,
                      animationDuration: `${2 + Math.random() * 3}s`
                    }}
                  />
                ))}
              </div>
            )}
            
            {style.backgroundEffects.includes('waves') && (
              <div className="absolute inset-0 opacity-30">
                <svg className="w-full h-full" viewBox="0 0 400 300">
                  <path
                    d="M0,100 Q100,50 200,100 T400,100 L400,300 L0,300 Z"
                    fill="url(#wave-gradient)"
                  />
                  <defs>
                    <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0.3)" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            )}
          </div>
        )}

        {/* Main Text */}
        <div className="relative z-10 flex items-center justify-center h-full p-4 sm:p-8">
          <div 
            className={`art-text font-bold ${style.textEffects || ''}`}
            style={getTextStyle()}
          >
            {text || 'WordArtistry'}
          </div>
        </div>

        {/* Overlay Effects */}
        {style.overlayEffects && (
          <div className={`absolute inset-0 ${style.overlayEffects}`} />
        )}
      </div>
      
      {/* Canvas Info */}
      <div className="mt-4 flex justify-between text-sm text-gray-400">
        <span>Style: {style.name}</span>
        <span>Ready to export</span>
      </div>
    </div>
  );
});

ArtCanvas.displayName = 'ArtCanvas';

export default ArtCanvas;