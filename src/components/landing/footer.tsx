import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lock, ShieldCheck, Zap } from "lucide-react";
import { CountdownTimer } from "./countdown-timer";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-900 text-white">
      <div className="container mx-auto px-4 md:px-6 py-12 lg:py-16">
        <div className="flex flex-col items-center text-center space-y-8">
          {/* Urgency Section */}
          <div className="flex items-center gap-3 text-amber-400 font-semibold text-lg md:text-xl">
            <Zap className="h-6 w-6 fill-amber-400" />
            <span>A PROMOÇÃO TERMINA EM</span>
            <Zap className="h-6 w-6 fill-amber-400" />
          </div>

          <CountdownTimer />

          {/* CTA Section */}
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter max-w-3xl">
            Não Deixe Para Depois: Transforme Suas Aulas de Inglês Hoje!
          </h2>
          <p className="max-w-2xl text-slate-300 md:text-xl">
            Junte-se a milhares de educadores que estão economizando tempo e engajando alunos como nunca antes.
          </p>

          <Button asChild size="lg" className="h-16 text-lg font-bold group w-full max-w-md" style={{backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))', boxShadow: '0 6px 25px hsl(var(--accent) / 0.5)'}}>
            <a href="#comprar">
              GARANTIR MEU ACESSO AGORA
              <ArrowRight className="ml-2 h-6 w-6 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Button>

          {/* Trust Signals */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-x-6 gap-y-3 text-slate-400 text-sm font-medium pt-4">
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-green-400" />
              <span>Acesso Imediato</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-green-400" />
              <span>Pagamento 100% Seguro</span>
            </div>
            <div className="flex items-center gap-2">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-400"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <span>Suporte Rápido</span>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-700 py-6">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-4 md:px-6">
          <Logo />
          <p className="text-sm text-slate-400 text-center md:text-left">
            © {currentYear} Inglês Divertido. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
              Termos de Uso
            </a>
            <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
              Política de Privacidade
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
