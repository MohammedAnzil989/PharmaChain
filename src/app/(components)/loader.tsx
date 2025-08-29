'use client'

import React from 'react'

interface BlinkingLoaderProps {
  // Optional custom text to display
  text?: string;
  
  // Orange-themed color options
  colorType?: 'light' | 'medium' | 'dark';
}

export default function BlinkingLoader({ 
  text = "Loading your Pharmacy...", 
  colorType = 'medium' 
}: BlinkingLoaderProps) {
  // Define background color based on color type
  const getBgColor = () => {
    switch(colorType) {
      case 'light': return 'bg-blue-950';
      case 'medium': return 'bg-blue-950';
      case 'dark': return 'bg-blue-950';
      default: return 'bg-blue-950';
    }
  }

  return (
    <div className="flex flex-col items-center min-h-screen justify-center p-4">
      <div className={`w-16 h-16 rounded-full ${getBgColor()} flex items-center justify-center shadow-md relative`}>
        {/* Food icon */}
        {/* <span className="text-3xl animate-blink">🍔</span> */}
        <span className="text-3xl animate-blink">🛡️</span>
        
        {/* Ring effect */}
        <span className="absolute inset-0 rounded-full border-4 border-blue-200 opacity-75 animate-ping"></span>
      </div>
      
      {/* Text with blinking dots */}
      <div className="mt-4 text-blue-700 font-medium">
        {text}
        <span className="inline-block w-1 animate-blink delay-100">.</span>
        <span className="inline-block w-1 animate-blink delay-200">.</span>
        <span className="inline-block w-1 animate-blink delay-300">.</span>
      </div>
    </div>
  )
}

// Add this to your globals.css or tailwind.config.js

/*
@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

.animate-blink {
  animation: blink 1.4s ease-in-out infinite;
}

.delay-100 {
  animation-delay: 0.2s;
}

.delay-200 {
  animation-delay: 0.4s;
}

.delay-300 {
  animation-delay: 0.6s;
}
*/