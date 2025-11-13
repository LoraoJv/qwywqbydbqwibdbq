'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const purchaseNames = ["João", "Maria", "Ana", "Lucas", "Fernanda", "Ricardo", "Carla"];
const purchaseCities = ["São Paulo", "Rio de Janeiro", "Curitiba", "Recife", "Belo Horizonte", "Porto Alegre", "Florianópolis"];

export function HeroSection() {
  const [notification, setNotification] = useState({ text: '', visible: false });

  // Purchase Notification Logic
  useEffect(() => {
    const showNotification = () => {
      const name = purchaseNames[Math.floor(Math.random() * purchaseNames.length)];
      const city = purchaseCities[Math.floor(Math.random() * purchaseCities.length)];
      setNotification({
        text: `${name} de ${city} acabou de garantir o acesso!`,
        visible: true,
      });

      setTimeout(() => {
        setNotification(prev => ({ ...prev, visible: false }));
      }, 5000); // Hide after 5 seconds
    };

    const initialDelay = setTimeout(showNotification, 5000); // First notification after 5s
    const intervalId = setInterval(showNotification, 45000); // Subsequent notifications every 45s

    return () => {
        clearTimeout(initialDelay);
        clearInterval(intervalId);
    };
  }, []);

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-br from-blue-800 via-blue-700 to-blue-500 flex flex-col items-center justify-center px-6 py-10 text-white overflow-hidden">
      
      {/* Notificações de compras */}
      {notification.visible && (
        <div className="fixed bottom-6 left-6 bg-white/10 backdrop-blur-md text-sm text-white px-4 py-2 rounded-lg shadow-lg animate-fade-in z-50">
          🎉 {notification.text}
        </div>
      )}

      {/* Card principal */}
      <div className="max-w-5xl w-full bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-10 border border-white/20">

        {/* Lado esquerdo: vídeo */}
        <div className="w-full md:w-1/2">
          <div className="aspect-video rounded-2xl overflow-hidden border-4 border-white/30 shadow-lg">
            <iframe
              className="w-full h-full"
              src="https://b-vz-8aee0569-bc3.tv.pandavideo.com.br/3c16c8e1-6a29-4d80-994b-0b5701bb3c20/playlist.m3u8"
              title="VSL - +500 Dinâmicas Interativas de Inglês"
              frameBorder="0"
              allowFullScreen>
            </iframe>
          </div>
        </div>

        {/* Lado direito: copy e CTA */}
        <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold leading-tight">
            Transforme o Inglês em uma Aventura para Seus Alunos
          </h1>
          <p className="text-lg font-light">
            +500 Dinâmicas Interativas para aulas mais divertidas, engajadoras e eficazes.  
            <span className="font-semibold"> Chega de aulas chatas!</span>
          </p>

          {/* CTA */}
          <div className="pt-4">
            <Button
              asChild
              size="lg"
              className="group w-auto h-auto text-lg font-bold px-10 py-4 rounded-2xl shadow-xl transition-transform transform hover:-translate-y-1 hover:shadow-2xl"
              style={{backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))'}}
            >
              <a href="#comprar">
                GARANTIR MEU ACESSO AGORA
              </a>
            </Button>
            <p className="text-sm mt-3 opacity-90 flex items-center justify-center md:justify-start gap-2">
              🛡️ <span>Garantia de 7 dias • Acesso vitalício apenas hoje!</span>
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
