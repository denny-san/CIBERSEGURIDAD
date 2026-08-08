import React, { useEffect } from 'react';

const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 450);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black px-6"
      role="status"
      aria-live="polite"
    >
      <h1 className="animate-in fade-in text-center font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Bienvenido
      </h1>
    </div>
  );
};

export default LoadingScreen;
