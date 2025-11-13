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
      className={`fixed top-0 left-0 w-full bg-gradient-to-r from-blue-800 via-blue-700 to-blue-500 text-white text-center py-3 shadow-lg z-50 transform transition-all duration-300 ${isScrolled ? 'scale-105 shadow-2xl' : 'scale-100'}`}
    >
      ⏰ Oferta expira em <span>{timeLeft.hours}:{timeLeft.minutes}:{timeLeft.seconds}</span> 
    </div>
  );
}
