import { BookMarked } from 'lucide-react';

export function Logo() {
  return (
    <a href="#" className="flex items-center space-x-2">
      <BookMarked className="h-8 w-8 text-primary" />
      <span className="text-xl font-black text-foreground">
        Inglês <span className="text-primary">Divertido</span>
      </span>
    </a>
  );
}
