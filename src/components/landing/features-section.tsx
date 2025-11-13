import { FileText, Code2, Smartphone, Printer } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: <FileText className="h-8 w-8 text-white" />,
    title: "Material Completo em PDF",
    description: "+500 dinâmicas interativas de Inglês organizadas e prontas para usar",
  },
  {
    icon: <Code2 className="h-8 w-8 text-white" />,
    title: "Atividades Estruturadas",
    description: "Todas as atividades organizadas por nível e habilidade linguística",
  },
  {
    icon: <Smartphone className="h-8 w-8 text-white" />,
    title: "Acesso Digital Completo",
    description: "Acesse por celular, tablet ou computador a qualquer hora",
  },
  {
    icon: <Printer className="h-8 w-8 text-white" />,
    title: "Pronto para Imprimir",
    description: "Material formatado para impressão em qualquer tamanho",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            O Que Você Vai Receber
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-green-500 rounded-full" />
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.slice(0, 3).map((feature, index) => (
            <Card
              key={index}
              className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-md transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <CardHeader className="p-0 mb-4">
                <div className="bg-primary rounded-full p-4 w-16 h-16 flex items-center justify-center">
                  {feature.icon}
                </div>
              </CardHeader>
              <CardTitle className="mb-2 text-lg font-bold">{feature.title}</CardTitle>
              <CardContent className="p-0">
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mx-auto mt-8 flex justify-center max-w-5xl">
            <Card
                className="flex flex-col items-center text-center p-6 bg-card rounded-xl shadow-md transition-all duration-300 hover:scale-105 hover:shadow-xl sm:w-1/2 lg:w-1/3"
            >
                <CardHeader className="p-0 mb-4">
                    <div className="bg-primary rounded-full p-4 w-16 h-16 flex items-center justify-center">
                    {features[3].icon}
                    </div>
                </CardHeader>
                <CardTitle className="mb-2 text-lg font-bold">{features[3].title}</CardTitle>
                <CardContent className="p-0">
                    <p className="text-sm text-muted-foreground">
                    {features[3].description}
                    </p>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}
