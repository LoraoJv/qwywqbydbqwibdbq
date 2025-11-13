import Image from "next/image"
import { BookOpen, Gamepad2, Mic, Puzzle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { placeholderImages } from "@/lib/placeholder-images"

const features = [
  {
    icon: <BookOpen className="h-10 w-10 text-primary" />,
    title: "Material Completo em PDF",
    description: "+500 dinâmicas interativas de Inglês organizadas e prontas para usar",
    imageId: "feature-comics"
  },
  {
    icon: <Puzzle className="h-10 w-10 text-primary" />,
    title: "Atividades Estruturadas",
    description: "Todas as atividades organizadas por nível e habilidade linguística",
    imageId: "feature-activities"
  },
  {
    icon: <Gamepad2 className="h-10 w-10 text-primary" />,
    title: "Acesso Digital Completo",
    description: "Acesse por celular, tablet ou computador a qualquer hora",
    imageId: "feature-games"
  },
  {
    icon: <Mic className="h-10 w-10 text-primary" />,
    title: "Pronto para Imprimir",
    description: "Material formatado para impressão em qualquer tamanho",
    imageId: "feature-music"
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm font-medium text-primary">
              Conteúdo Incrível
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              O método que funciona para crianças de <span className="font-black text-primary">TODAS</span> as idades
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Um arsenal completo de materiais criados por especialistas para prender a atenção e acelerar o aprendizado do seu filho.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-4 mt-12">
          {features.map((feature, index) => {
            const image = placeholderImages.find(p => p.id === feature.imageId)
            return (
              <Card key={index} className="h-full transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
                <CardHeader className="flex flex-col items-center text-center pb-4">
                  {image && (
                     <Image
                      src={image.imageUrl}
                      alt={image.description}
                      data-ai-hint={image.imageHint}
                      width={200}
                      height={150}
                      className="rounded-lg object-cover mb-4 aspect-[4/3]"
                    />
                  )}
                  {feature.icon}
                  <CardTitle className="mt-4">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
