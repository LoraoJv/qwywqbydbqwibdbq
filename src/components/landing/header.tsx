'use client';

import { useState, useEffect } from 'react';
import { Logo } from "@/components/logo"
import { CountdownTimer } from './countdown-timer';
import { cn } from '@/lib/utils';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={cn(
      "sticky top-0 z-40 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-shadow duration-300",
      { 'shadow-lg': isScrolled }
    )}>
      <div className="flex flex-col items-center justify-center gap-3">
        <CountdownTimer />
        <div className="container flex h-auto max-w-screen-2xl items-center justify-center py-3">
          <Logo />
        </div>
      </div>
    </header>
  )
}
