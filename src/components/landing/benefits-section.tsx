import Image from "next/image"
import { CheckCircle2, Gift, InfinityIcon } from "lucide-react"
import { placeholderImages } from "@/lib/placeholder-images"
import { Card, CardContent } from "@/components/ui/card"

const benefits = [
  {
    icon: <CheckCircle2 className="text-green-500" />,
    text: "+500 Dinâmicas e Atividades prontas para usar.",
  },
  {
    icon: <CheckCircle2 className="text-green-500" />,
    text: "Material em PDF de alta qualidade para impressão.",
  },
  {
    icon: <CheckCircle2 className="text-green-500" />,
    text: "Separação por temas: cores, animais, família, etc.",
  },
  {
    icon: <InfinityIcon className="text-primary" />,
    text: "Acesso vitalício para usar quando e como quiser.",
  },
]

const bonuses = [
    {
      icon: <Gift className="text-amber-500" />,
      text: "BÔNUS #1: E-book com Músicas Infantis em Inglês.",
    },
    {
      icon: <Gift className="text-amber-500" />,
      text: "BÔNUS #2: Guia para Pais: como criar um ambiente bilíngue.",
    },
    {
      icon: <Gift className="text-amber-500" />,
      text: "BÔNUS #3: Pacote de Flashcards Imprimíveis.",
    },
]

export function BenefitsSection() {
    const benefitsImage = placeholderImages.find(p => p.id === 'benefits-materials');

  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <Card className="overflow-hidden shadow-lg transform transition-all duration-300 hover:shadow-2xl">
            <div className="grid md:grid-cols-2">
                <div className="p-8 md:p-12 lg:p-16 space-y-6">
                    <div className="space-y-3">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                            O que Você Leva ao Adquirir o Pacote Completo Hoje:
                        </h2>
                        <p className="text-muted-foreground md:text-xl/relaxed">
                            Um investimento único para um desenvolvimento contínuo. Veja tudo que está incluso no seu acesso:
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 pt-4">
                        <ul className="space-y-4">
                        {benefits.map((item, index) => (
                            <li key={index} className="flex items-center gap-3">
                            <div className="flex-shrink-0">{item.icon}</div>
                            <span className="font-medium">{item.text}</span>
                            </li>
                        ))}
                        </ul>
                        <ul className="space-y-4">
                        {bonuses.map((item, index) => (
                            <li key={index} className="flex items-center gap-3">
                            <div className="flex-shrink-0">{item.icon}</div>
                            <span className="font-medium">{item.text}</span>
                            </li>
                        ))}
                        </ul>
                    </div>
                </div>
                {benefitsImage && (
                    <div className="relative min-h-[300px] md:min-h-0">
                        <Image
                            src={benefitsImage.imageUrl}
                            alt={benefitsImage.description}
                            data-ai-hint={benefitsImage.imageHint}
                            fill
                            className="object-cover"
                        />
                    </div>
                )}
            </div>
        </Card>
      </div>
    </section>
  )
}
