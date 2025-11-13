import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative w-full pt-16 pb-20 md:pt-24 md:pb-28 lg:pt-32 lg:pb-36 bg-gradient-to-br from-purple-100 via-blue-50 to-white">
       <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern opacity-5" style={{
        maskImage: 'linear-gradient(to bottom, white, transparent 90%)'
      }}></div>
      <div className="container px-4 md:px-6 z-10 relative">
        <div className="flex flex-col items-center justify-center space-y-6 text-center">
            <h1 className="text-4xl font-black tracking-tighter sm:text-5xl md:text-6xl max-w-3xl bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-purple-600">
                Transforme o Inglês em uma Aventura para Seus Alunos
            </h1>
            <p className="max-w-[700px] text-muted-foreground md:text-xl">
                +500 Dinâmicas Interativas para aulas mais divertidas, engajadoras e eficazes. Chega de aulas chatas!
            </p>
            <div className="flex flex-col items-center gap-4 w-full max-w-md">
              <Button asChild size="lg" className="group w-full h-14 text-lg font-bold" style={{backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))', boxShadow: '0 6px 25px hsl(var(--accent) / 0.4)'}}>
                <a href="#comprar">
                  GARANTIR MEU ACESSO AGORA
                  <ArrowRight className="ml-2 h-6 w-6 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Button>
               <div className="flex items-center text-sm font-medium text-purple-700">
                    <Sparkles className="mr-2 h-4 w-4 fill-purple-400" />
                    <span>Apenas hoje com acesso <strong>vitalício</strong>!</span>
                </div>
            </div>
        </div>
      </div>
    </section>
  )
}
