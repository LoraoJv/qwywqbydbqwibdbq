import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Mariana S.",
    role: "Mãe do Lucas, 5 anos",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    text: "Meu filho odiava inglês, mas agora ele pede pra fazer as atividades! O material é lindo, colorido e superou minhas expectativas. Recomendo demais!",
  },
  {
    name: "Rafael P.",
    role: "Pai da Sofia, 7 anos",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704e",
    text: "Impressionante a qualidade e a quantidade de conteúdo. Vale cada centavo. A Sofia está aprendendo muito e se divertindo ao mesmo tempo.",
  },
  {
    name: "Carla B.",
    role: "Professora de Inglês",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704f",
    text: "Como professora, eu sei o valor de um bom material. Esse pacote é fantástico para complementar as aulas ou para os pais que querem participar ativamente da educação dos filhos.",
  },
]

function Stars({ rating = 5 }: { rating?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: rating }).map((_, i) => (
        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  )
}

export function TestimonialsSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
            Pais e Mães que Aprovaram (e os filhos também!)
          </h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Veja o que estão dizendo sobre as dinâmicas que estão revolucionando o aprendizado de inglês.
          </p>
        </div>
        <div className="grid w-full grid-cols-1 gap-6 pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="text-left">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Stars />
                <p className="text-sm text-foreground/80">&quot;{testimonial.text}&quot;</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
