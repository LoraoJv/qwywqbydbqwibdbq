'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(5820); // 1 hour and 37 minutes in seconds

  useEffect(() => {
    if (timeLeft <= 0) return;

    const intervalId = setInterval(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timeLeft]);

  const formatTime = (timeInSeconds: number) => {
    const hours = String(Math.floor(timeInSeconds / 3600)).padStart(2, '0');
    const minutes = String(Math.floor((timeInSeconds % 3600) / 60)).padStart(2, '0');
    const seconds = String(timeInSeconds % 60).padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  };

  return (
    <div className={cn(
        "bg-primary text-primary-foreground font-semibold text-center py-2 w-full",
        "font-body"
    )}>
      <span>Oferta expira em {formatTime(timeLeft)}</span>
    </div>
  );
}
