"use client";

import { useState, useEffect } from 'react';

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const endOfDay = new Date(now);
      endOfDay.setHours(23, 59, 59, 999);

      const totalSeconds = Math.floor((endOfDay.getTime() - now.getTime()) / 1000);

      if (totalSeconds < 0) {
        return { hours: 0, minutes: 0, seconds: 0 };
      }

      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      return { hours, minutes, seconds };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (time: number) => time.toString().padStart(2, '0');

  return (
    <div className="flex items-center justify-center space-x-2 md:space-x-4">
      <div className="text-center p-3 md:p-4 bg-slate-800 rounded-lg w-20 md:w-28">
        <div className="text-3xl md:text-5xl font-black text-primary">{formatTime(timeLeft.hours)}</div>
        <div className="text-xs md:text-sm text-slate-400">HORAS</div>
      </div>
      <div className="text-3xl md:text-5xl font-black text-primary">:</div>
      <div className="text-center p-3 md:p-4 bg-slate-800 rounded-lg w-20 md:w-28">
        <div className="text-3xl md:text-5xl font-black text-primary">{formatTime(timeLeft.minutes)}</div>
        <div className="text-xs md:text-sm text-slate-400">MINUTOS</div>
      </div>
      <div className="text-3xl md:text-5xl font-black text-primary">:</div>
      <div className="text-center p-3 md:p-4 bg-slate-800 rounded-lg w-20 md:w-28">
        <div className="text-3xl md:text-5xl font-black text-amber-400">{formatTime(timeLeft.seconds)}</div>
        <div className="text-xs md:text-sm text-slate-400">SEGUNDOS</div>
      </div>
    </div>
  );
}
