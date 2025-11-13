'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";

const purchaseNames = ["João", "Maria", "Ana", "Lucas", "Fernanda", "Ricardo", "Carla"];
const purchaseCities = ["São Paulo", "Rio de Janeiro", "Curitiba", "Recife", "Belo Horizonte", "Porto Alegre", "Florianópolis"];

export function HeroSection() {
  const [notification, setNotification] = useState({ text: '', visible: false });
  const [timeLeft, setTimeLeft] = useState('02:00:00');

  // Countdown Timer Logic
  useEffect(() => {
    let countdownTime = 2 * 60 * 60;
    const intervalId = setInterval(() => {
      if (countdownTime > 0) {
        countdownTime--;
        const h = String(Math.floor(countdownTime / 3600)).padStart(2, "0");
        const m = String(Math.floor((countdownTime % 3600) / 60)).padStart(2, "0");
        const s = String(countdownTime % 60).padStart(2, "0");
        setTimeLeft(`${h}:${m}:${s}`);
      } else {
        clearInterval(intervalId);
      }
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);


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
    <section className="relative w-full min-h-screen bg-gradient-to-br from-blue-800 via-blue-700 to-blue-500 flex flex-col items-center justify-center px-6 py-12 text-white overflow-hidden">

      {/* Notificações de compras */}
      {notification.visible && (
        <div className="fixed bottom-6 left-6 bg-white/10 backdrop-blur-md text-sm text-white px-4 py-2 rounded-lg shadow-lg animate-fade-in z-50">
          🎉 {notification.text}
        </div>
      )}

      {/* Card principal vertical */}
      <div className="max-w-3xl w-full bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-8 flex flex-col items-center gap-8 border border-white/20">

        {/* Headline */}
        <h1 className="text-3xl md:text-4xl font-bold text-center leading-tight opacity-0 translate-y-8 animate-fade-slide">
          Transforme o Inglês em uma Aventura para Seus Alunos
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl font-light text-center opacity-0 translate-y-8 animate-fade-slide delay-100">
          +500 Dinâmicas Interativas para aulas mais divertidas, engajadoras e eficazes.<br />
          <span className="font-semibold">Chega de aulas chatas!</span>
        </p>

        {/* VSL vertical 9:16 */}
        <div className="w-full max-w-xs aspect-[9/16] rounded-2xl overflow-hidden border-4 border-white/20 shadow-lg opacity-0 translate-y-8 animate-fade-slide delay-200 hover:scale-105 transition-transform duration-500">
          <iframe
            className="w-full h-full"
            src="https://b-vz-8aee0569-bc3.tv.pandavideo.com.br/3c16c8e1-6a29-4d80-994b-0b5701bb3c20/playlist.m3u8"
            title="VSL - +500 Dinâmicas Interativas de Inglês"
            frameBorder="0"
            allowFullScreen>
          </iframe>
        </div>

        {/* Contador regressivo */}
        <div className="text-xl font-semibold bg-white/20 py-2 px-6 rounded-xl inline-block opacity-0 translate-y-8 animate-fade-slide delay-300 hover:scale-105 transition-transform duration-500">
          ⏰ Oferta expira em <span id="time">{timeLeft}</span>
        </div>

        {/* Botão CTA */}
        <a href="#comprar"
           className="mt-4 inline-block bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold px-10 py-4 rounded-2xl shadow-xl text-lg transition-all transform hover:-translate-y-1 hover:scale-105 hover:shadow-2xl animate-fade-slide delay-400">
          GARANTIR MEU ACESSO AGORA
        </a>

        {/* Mensagem de urgência / garantia */}
        <p className="text-sm mt-2 opacity-90 flex items-center justify-center gap-2 opacity-0 translate-y-8 animate-fade-slide delay-500">
          🛡️ <span>Garantia de 7 dias • Acesso vitalício apenas hoje!</span>
        </p>

      </div>
    </section>
  );
}
