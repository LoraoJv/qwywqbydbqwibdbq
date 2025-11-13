import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Como vou receber o material?",
    answer: "O acesso é imediato após a confirmação do pagamento. Você receberá um e-mail com um link para baixar todo o material em formato PDF, pronto para imprimir e usar.",
  },
  {
    question: "É um pagamento único ou mensalidade?",
    answer: "É um pagamento 100% único! Você paga apenas uma vez e tem acesso vitalício a todo o conteúdo, incluindo futuras atualizações.",
  },
  {
    question: "Para qual idade é recomendado?",
    answer: "O material é versátil e foi pensado para crianças de 3 a 10 anos. As atividades possuem diferentes níveis de complexidade, acompanhando o desenvolvimento do seu filho.",
  },
  {
    question: "O pagamento é seguro?",
    answer: "Sim, 100% seguro. Utilizamos a maior e mais segura plataforma de pagamentos da América Latina. Seus dados estão completamente protegidos.",
  },
  {
    question: "E se eu não gostar do material?",
    answer: "Risco zero! Você tem uma garantia incondicional de 7 dias. Se por qualquer motivo não ficar satisfeito, basta nos enviar um e-mail e devolvemos 100% do seu dinheiro, sem perguntas.",
  },
]

export function FaqSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container max-w-4xl px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Perguntas Frequentes
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            Ainda tem alguma dúvida? A gente te ajuda a resolver.
          </p>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-lg font-semibold text-left">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-lg text-muted-foreground text-left">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
