import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  altText: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ beforeImage, afterImage, altText }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
      const percentage = (x / rect.width) * 100;
      setSliderPosition(percentage);
    }
  }, []);

  const onMouseDown = () => setIsDragging(true);
  const onMouseUp = () => setIsDragging(false);
  const onMouseMove = (e: React.MouseEvent) => {
    if (isDragging) handleMove(e.clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[300px] md:h-[500px] overflow-hidden cursor-ew-resize group select-none rounded-sm shadow-xl border-4 border-white"
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onTouchMove={onTouchMove}
    >
      {/* Before Image (Background) */}
      <img 
        src={beforeImage} 
        alt={`Before ${altText}`} 
        className="absolute top-0 left-0 w-full h-full object-cover grayscale"
      />
      
      {/* Badge Before */}
      <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-sm backdrop-blur-sm z-10">
        Before
      </div>

      {/* After Image (Clipped on top) */}
      <div 
        className="absolute top-0 left-0 h-full w-full overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img 
          src={afterImage} 
          alt={`After ${altText}`} 
          className="absolute top-0 left-0 w-full h-full object-cover" 
        />
        {/* Badge After */}
        <div className="absolute top-4 right-4 bg-brand-blue/90 text-white px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-sm backdrop-blur-sm">
          After
        </div>
      </div>

      {/* Slider Handle */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-brand-blue cursor-ew-resize shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20 flex items-center justify-center"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="w-8 h-8 bg-brand-blue rounded-full shadow-lg flex items-center justify-center text-white -ml-3.5 border-2 border-white">
          <ChevronLeft size={14} className="-mr-0.5" />
          <ChevronRight size={14} className="-ml-0.5" />
        </div>
      </div>
    </div>
  );
};