'use client';

import { useState, useRef, useEffect } from 'react';

export default function Page() {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [isShowing, setIsShowing] = useState(true);
  const [moveCount, setMoveCount] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    // Initialize NO button position
    const randomX = Math.random() * (window.innerWidth - 100);
    const randomY = Math.random() * (window.innerHeight - 80);
    setNoPosition({ x: Math.max(10, randomX), y: Math.max(10, randomY) });
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleNoMove = () => {
    // Generate random position within viewport bounds with buffer
    const buttonWidth = isMobile ? 80 : 100;
    const buttonHeight = 50;
    const buffer = isMobile ? 20 : 60;
    
    const maxX = Math.max(buffer, window.innerWidth - buttonWidth - buffer);
    const maxY = Math.max(buffer, window.innerHeight - buttonHeight - buffer);
    
    const randomX = Math.random() * maxX + buffer;
    const randomY = Math.random() * maxY + buffer;
    
    setNoPosition({ x: randomX, y: randomY });
    setMoveCount(prev => prev + 1);
  };

  const handleNoMouseEnter = () => {
    handleNoMove();
  };

  const handleNoClick = () => {
    handleNoMove();
  };

  const handleYes = () => {
    setIsShowing(false);
  };

  return (
    <div className="w-full h-screen bg-gradient-to-br from-background via-purple-100 to-pink-100 flex items-center justify-center overflow-hidden p-4 md:p-0">
      {isShowing ? (
        <div className="bg-white rounded-2xl md:rounded-3xl shadow-2xl p-6 md:p-12 text-center max-w-md mx-auto z-10">
          <h1 className="text-2xl md:text-4xl font-bold text-foreground mb-4 md:mb-6">
            Will you go on a trip with me?
          </h1>
          <p className="text-muted-foreground text-base md:text-lg mb-8 md:mb-10">
            Be honest, choose wisely...
          </p>

          <div className="flex gap-3 md:gap-4 justify-center relative mb-6">
            {/* YES Button - Always in same position */}
            <button
              onClick={handleYes}
              className="px-6 md:px-8 py-2 md:py-3 bg-accent hover:bg-accent/90 text-accent-foreground rounded-full font-bold text-base md:text-lg transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
            >
              YES
            </button>
          </div>

          <div className="relative h-20">
            {/* NO Button - Moves away with animation */}
            <button
              ref={noButtonRef}
              onMouseEnter={handleNoMouseEnter}
              onMouseMove={handleNoMouseEnter}
              onTouchStart={handleNoClick}
              onClick={handleNoClick}
              style={{
                position: 'fixed',
                left: `${noPosition.x}px`,
                top: `${noPosition.y}px`,
                transition: moveCount < 2 ? 'all 0.3s ease-out' : 'all 0.2s ease-in-out',
              }}
              className="px-5 md:px-8 py-2 md:py-3 bg-gray-300 hover:bg-gray-300 text-gray-700 rounded-full font-bold text-sm md:text-lg shadow-lg cursor-pointer animate-pulse whitespace-nowrap"
            >
              NO
            </button>
          </div>

          <p className="text-xs md:text-sm text-muted-foreground mt-6">
            (You can&apos;t click NO... try!)
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl md:rounded-3xl shadow-2xl p-8 md:p-12 text-center max-w-md mx-auto z-10 animate-bounce">
          <h1 className="text-4xl md:text-5xl mb-4">
            🎊
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold text-accent mb-4 md:mb-6">
            YES!
          </h2>
          <p className="text-lg md:text-xl text-foreground mb-6 md:mb-8">
            Let&apos;s have an amazing trip together!
          </p>
          <button
            onClick={() => setIsShowing(true)}
            className="px-5 md:px-6 py-2 md:py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-bold text-sm md:text-base transition-all hover:scale-105"
          >
            Ask Again
          </button>
        </div>
      )}
    </div>
  );
}
