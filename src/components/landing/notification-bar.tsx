'use client';

import { useState, useEffect } from 'react';
import { ShoppingCart, Zap } from 'lucide-react';

const fakePurchases = [
  { name: 'Ana C.', location: 'São Paulo, SP' },
  { name: 'Marcos R.', location: 'Rio de Janeiro, RJ' },
  { name: 'Juliana F.', location: 'Belo Horizonte, MG' },
  { name: 'Pedro L.', location: 'Curitiba, PR' },
  { name: 'Fernanda S.', location: 'Salvador, BA' },
  { name: 'Carlos M.', location: 'Porto Alegre, RS' },
  { name: 'Beatriz G.', location: 'Brasília, DF' },
  { name: 'Thiago A.', location: 'Recife, PE' },
];

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: '00', minutes: '00', seconds: '00' });
  const [isOfferOver, setIsOfferOver] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const endOfDay = new Date(now);
      endOfDay.setHours(23, 59, 59, 999);
      
      const difference = endOfDay.getTime() - now.getTime();

      if (difference > 0) {
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        return {
            hours: hours.toString().padStart(2, '0'),
            minutes: minutes.toString().padStart(2, '0'),
            seconds: seconds.toString().padStart(2, '0'),
        };
      } else {
        setIsOfferOver(true);
        return { hours: '00', minutes: '00', seconds: '00' };
      }
    };
    
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (isOfferOver) {
    return <span className="font-bold text-red-500">Oferta Encerrada!</span>;
  }

  return (
    <div className="flex items-center gap-2">
      <span className="font-bold text-primary">A promoção termina em:</span>
      <span className="bg-primary/20 text-primary font-bold py-1 px-2 rounded-md">{timeLeft.hours}</span>:
      <span className="bg-primary/20 text-primary font-bold py-1 px-2 rounded-md">{timeLeft.minutes}</span>:
      <span className="bg-primary/20 text-primary font-bold py-1 px-2 rounded-md">{timeLeft.seconds}</span>
      <Zap className="h-4 w-4 text-amber-500 fill-amber-500" />
    </div>
  );
};


const PurchaseNotification = () => {
    const [currentPurchase, setCurrentPurchase] = useState(fakePurchases[0]);
    const [isVisible, setIsVisible] = useState(true);
  
    useEffect(() => {
      const cyclePurchases = () => {
        setIsVisible(false);
  
        setTimeout(() => {
          setCurrentPurchase(prev => {
            const currentIndex = fakePurchases.indexOf(prev);
            const nextIndex = (currentIndex + 1) % fakePurchases.length;
            return fakePurchases[nextIndex];
          });
          setIsVisible(true);
        }, 500); // fade-out duration
      };
  
      const intervalId = setInterval(cyclePurchases, 5000); // change every 5 seconds
  
      return () => clearInterval(intervalId);
    }, []);
  
    return (
      <div className={`transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="flex items-center gap-2">
          <ShoppingCart className="h-5 w-5 text-primary" />
          <p>
            <span className="font-bold">{currentPurchase.name}</span>
            <span className="text-muted-foreground"> de {currentPurchase.location}</span> acabou de garantir o acesso.
          </p>
        </div>
      </div>
    );
  };

export function NotificationBar() {
  return (
    <div className="bg-secondary text-sm font-medium w-full py-2 border-b">
      <div className="container mx-auto flex items-center justify-center lg:justify-between flex-wrap gap-2 px-4">
        <div className="hidden lg:flex">
            <PurchaseNotification />
        </div>
        <CountdownTimer />
      </div>
    </div>
  );
}
