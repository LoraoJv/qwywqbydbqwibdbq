import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section className="w-full bg-gradient-to-r from-blue-700 via-blue-600 to-blue-400 flex items-center justify-center px-6 py-12 min-h-[80vh]">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
        {/* Texto principal */}
        <div className="text-white space-y-6">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            Transforme o Inglês em uma Aventura para Seus Alunos
          </h1>
          <p className="text-lg md:text-xl font-light">
            +500 Dinâmicas Interativas para aulas mais divertidas, engajadoras e eficazes.<br />
            <span className="font-semibold">Chega de aulas chatas!</span>
          </p>

          {/* Botão CTA */}
          <div className="pt-4">
            <Button
              asChild
              size="lg"
              className="group w-auto h-14 text-lg font-bold px-8 py-4 rounded-2xl shadow-lg transition-transform transform hover:-translate-y-1"
              style={{backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))'}}
            >
              <a href="#comprar">
                GARANTIR MEU ACESSO AGORA
                <ArrowRight className="ml-2 h-6 w-6 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Button>
          </div>

          {/* Urgência */}
          <p className="text-sm mt-3 flex items-center gap-2 opacity-90">
            <Sparkles className="h-4 w-4 fill-yellow-300 text-yellow-300" />
            <span>Apenas hoje com acesso <strong>vitalício</strong>!</span>
          </p>
        </div>

        {/* VSL (Vídeo de Vendas) */}
        <div className="relative flex justify-center">
          <div className="w-full max-w-[480px] aspect-video rounded-2xl border border-blue-200 shadow-2xl overflow-hidden bg-blue-900/30 backdrop-blur-sm">
            <iframe
              className="w-full h-full rounded-2xl"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="VSL - +500 Dinâmicas Interativas de Inglês"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}