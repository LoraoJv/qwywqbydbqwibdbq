import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, PlayCircle } from "lucide-react"
import { placeholderImages } from "@/lib/placeholder-images"

export function HeroSection() {
  const heroImage = placeholderImages.find(p => p.id === 'hero-kids-learning');

  return (
    <section className="relative w-full py-12 md:py-24 lg:py-32 xl:py-40">
      <div className="container px-4 md:px-6 z-10 relative">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center space-y-6">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">
              Aprendizado Divertido Garantido
            </div>
            <h1 className="text-4xl font-black tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-800">
              Transforme o Inglês em uma Aventura para Seu Filho!
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl">
              Chega de aulas chatas! Com as +500 Dinâmicas Interativas, seu pequeno vai aprender inglês sorrindo, de forma natural e eficaz, sem sair de casa.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" className="group" style={{backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))', boxShadow: '0 4px 20px hsl(var(--accent) / 0.4)'}}>
                <a href="#comprar">
                  QUERO ACESSO IMEDIATO
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#features">
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Ver uma demonstração
                </a>
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-center">
            {heroImage && (
               <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                data-ai-hint={heroImage.imageHint}
                width={600}
                height={400}
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square transform transition-transform duration-500 hover:scale-105"
              />
            )}
          </div>
        </div>
      </div>
      <div className="absolute top-0 right-0 -z-0 h-full w-full opacity-20 [mask-image:radial-gradient(closest-side,white,transparent)] sm:w-1/2" style={{
        backgroundImage: 'radial-gradient(circle at 80% 20%, hsl(var(--primary)), transparent 50%)'
      }}></div>
    </section>
  )
}
