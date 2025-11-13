'use client';

import { useState, useEffect } from 'react';

const purchaseNames = ["João", "Maria", "Ana", "Lucas", "Fernanda", "Ricardo", "Carla"];
const purchaseCities = ["São Paulo", "Rio de Janeiro", "Curitiba", "Recife", "Belo Horizonte", "Porto Alegre", "Florianópolis"];

export function HeroSection() {
  const [timeLeft, setTimeLeft] = useState(2 * 60 * 60);
  const [notification, setNotification] = useState({ text: '', visible: false });

  // Countdown Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prevTime => (prevTime > 0 ? prevTime - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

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

    // Countdown scroll animation
    useEffect(() => {
        const fixedCountdown = document.getElementById("fixed-countdown");
        if (!fixedCountdown) return;

        const handleScroll = () => {
            if (window.scrollY > 50) {
                fixedCountdown.classList.add("scale-105", "shadow-lg");
                fixedCountdown.classList.remove("scale-100");
            } else {
                fixedCountdown.classList.remove("scale-105", "shadow-lg");
                fixedCountdown.classList.add("scale-100");
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-br from-blue-800 via-blue-700 to-blue-600 flex flex-col items-center justify-center px-6 py-12 text-white overflow-hidden">
        {/* Contador fixo discreto */}
        <div id="fixed-countdown" className="fixed top-4 left-1/2 -translate-x-1/2 w-auto px-6 py-2 bg-blue-900/80 text-white font-sans font-semibold rounded-full shadow-md z-50 transition-all duration-300">
            ⏰ Oferta expira em <span>{formatTime(timeLeft)}</span>
        </div>

        {/* Notificações discretas */}
        {notification.visible && (
            <div className="fixed bottom-6 left-6 bg-white/10 backdrop-blur-md text-sm text-white px-4 py-2 rounded-lg shadow-md opacity-0 transform translate-x-6 transition-all duration-500 animate-fade-slide-in">
                🎉 {notification.text}
            </div>
        )}

        {/* Card principal vertical */}
        <div className="max-w-3xl w-full bg-white/10 backdrop-blur-md rounded-2xl shadow-lg p-8 flex flex-col items-center gap-6 border border-white/20">

            {/* Headline */}
            <h1 className="text-3xl md:text-4xl font-bold text-center leading-tight opacity-0 translate-y-6 animate-fade-slide">
                Transforme o Inglês em uma Aventura para Seus Alunos
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl font-light text-center opacity-0 translate-y-6 animate-fade-slide delay-100">
                +500 Dinâmicas Interativas para aulas mais divertidas, engajadoras e eficazes.<br />
                <span className="font-semibold">Chega de aulas chatas!</span>
            </p>

            {/* VSL vertical 9:16 com borda leve */}
            <div className="w-full max-w-xs aspect-[9/16] rounded-xl overflow-hidden border-2 border-white/20 shadow-md opacity-0 translate-y-6 animate-fade-slide delay-200">
                <iframe
                    className="w-full h-full"
                    src="https://b-vz-8aee0569-bc3.tv.pandavideo.com.br/3c16c8e1-6a29-4d80-994b-0b5701bb3c20/playlist.m3u84"
                    title="VSL - +500 Dinâmicas Interativas de Inglês"
                    frameBorder="0"
                    allowFullScreen>
                </iframe>
            </div>

            {/* Botão CTA clean e chamativo */}
            <a href="#comprar"
               className="mt-4 inline-block bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold px-10 py-4 rounded-xl shadow-md text-lg transition-transform transform hover:-translate-y-1">
                GARANTIR MEU ACESSO AGORA
            </a>

            {/* Mensagem de urgência / garantia */}
            <p className="text-sm mt-2 opacity-90 flex items-center justify-center gap-2 opacity-0 translate-y-6 animate-fade-slide delay-300">
                🛡️ <span>Garantia de 7 dias • Acesso vitalício apenas hoje!</span>
            </p>
        </div>
    </section>
  );
}
