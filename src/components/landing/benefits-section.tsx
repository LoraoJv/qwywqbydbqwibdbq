import { Users, Check, RefreshCw, Gamepad2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const benefits = [
  {
    icon: <Users className="h-8 w-8 text-white" />,
    title: "Para Todas as Idades",
    description: "Atividades adaptadas desde educação infantil até ensino médio.",
  },
  {
    icon: <Check className="h-8 w-8 text-white" />,
    title: "Metodologia Comunicativa",
    description: "Dinâmicas focadas na comunicação real e prática do idioma.",
  },
  {
    icon: <RefreshCw className="h-8 w-8 text-white" />,
    title: "Atualizações Mensais",
    description: "Novas dinâmicas adicionadas todo mês sem custo extra.",
  },
  {
    icon: <Gamepad2 className="h-8 w-8 text-white" />,
    title: "Aprendizado Divertido",
    description: "Metodologia lúdica que engaja e motiva os alunos.",
  },
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Benefícios Exclusivos
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-green-500 rounded-full" />
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="flex flex-col items-center text-center p-6 transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <CardHeader className="p-0 mb-4">
                <div className="bg-green-500 rounded-full p-4 w-16 h-16 flex items-center justify-center">
                  {benefit.icon}
                </div>
              </CardHeader>
              <CardTitle className="mb-2 text-lg font-semibold">{benefit.title}</CardTitle>
              <CardContent className="p-0">
                <p className="text-sm text-muted-foreground">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
