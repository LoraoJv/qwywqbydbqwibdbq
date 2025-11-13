import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { placeholderImages } from "@/lib/placeholder-images";

const benefitsList = [
  { text: "+500 Dinâmicas e Atividades prontas para usar." },
  { text: "Material em PDF de alta qualidade para impressão." },
  { text: "Separação por temas: cores, animais, família, etc." },
  { text: "Acesso vitalício para usar quando e como quiser." },
  { text: "BÔNUS #1: E-book com Músicas Infantis em Inglês." },
  { text: "BÔNUS #2: Guia para Pais: como criar um ambiente bilíngue." },
  { text: "BÔNUS #3: Pacote de Flashcards Imprimíveis." },
];

const benefitsImage = placeholderImages.find(p => p.id === 'benefits-materials');

export function IncludedItemsSection() {
  return (
    <section id="materials" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <Card className="w-full max-w-6xl mx-auto shadow-lg overflow-hidden rounded-2xl">
            <div className="grid md:grid-cols-2">
                <div className="p-8 md:p-12 lg:p-16 space-y-6">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                        O que Você Leva ao Adquirir o Pacote Completo Hoje:
                    </h2>
                    <p className="text-muted-foreground md:text-xl">
                        Um investimento único para um desenvolvimento contínuo. Veja tudo que está incluso no seu acesso:
                    </p>
                    <ul className="space-y-4">
                        {benefitsList.map((benefit, index) => (
                        <li key={index} className="flex items-start">
                            <CheckCircle2 className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                            <span className="text-lg text-foreground/90">{benefit.text}</span>
                        </li>
                        ))}
                    </ul>
                </div>
                <div className="relative min-h-[300px] md:min-h-0">
                    {benefitsImage && (
                        <Image
                            src={benefitsImage.imageUrl}
                            alt={benefitsImage.description}
                            fill
                            className="object-cover"
                            data-ai-hint={benefitsImage.imageHint}
                        />
                    )}
                </div>
            </div>
        </Card>
      </div>
    </section>
  );
}
