'use client';

import { useState, useEffect } from 'react';

export function NotificationBar() {
  const [timeLeft, setTimeLeft] = useState({ hours: '02', minutes: '00', seconds: '00' });
  const [isScrolled, setIsScrolled] = useState(false);

  // Lógica do contador regressivo
  useEffect(() => {
    let countdownTime = 2 * 60 * 60;

    const timer = setInterval(() => {
      if (countdownTime > 0) {
        countdownTime--;
      }
      
      const hours = String(Math.floor(countdownTime / 3600)).padStart(2, '0');
      const minutes = String(Math.floor((countdownTime % 3600) / 60)).padStart(2, '0');
      const seconds = String(countdownTime % 60).padStart(2, '0');
      setTimeLeft({ hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Lógica da animação no scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div 
        className={`fixed top-4 left-1/2 -translate-x-1/2 w-auto px-6 py-3 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white font-sans font-semibold rounded-full shadow-2xl z-50 flex items-center justify-center text-lg transition-all duration-300 animate-pulse-slow ${isScrolled ? 'scale-105 shadow-2xl bg-blue-700/90' : 'scale-100'}`}
    >
      ⏰ Oferta expira em <span>{timeLeft.hours}:{timeLeft.minutes}:{timeLeft.seconds}</span>
    </div>
  );
}
