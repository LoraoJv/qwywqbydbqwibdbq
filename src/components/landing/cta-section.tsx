import { Button } from "@/components/ui/button"
import { ShieldCheck, ArrowRight, Zap } from "lucide-react"
import Link from "next/link";

export function CtaSection() {
  return (
    <section id="comprar" className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-background to-secondary">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-black tracking-tighter md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-800">
            Acesso Imediato a um Mundo de Aprendizado!
          </h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed">
            Não perca esta oportunidade única de investir no futuro do seu filho por um preço simbólico.
          </p>
        </div>
        <div className="mx-auto w-full max-w-sm lg:max-w-md">
          <div className="rounded-2xl border-4 border-primary bg-card p-8 shadow-2xl shadow-primary/20 space-y-6">
            <div className="space-y-2 text-center">
              <p className="text-lg font-medium text-muted-foreground">Pacote Completo + Bônus Exclusivos</p>
              <p className="text-2xl font-bold">
                <span className="mr-2 text-muted-foreground line-through">De R$97,00</span>
              </p>
              <p className="text-5xl font-black text-primary">POR APENAS R$29,00</p>
              <p className="text-sm text-muted-foreground">Pagamento único, acesso vitalício.</p>
            </div>
            <Link href="https://pay.kiwify.com.br/2HhsDNA">
              <Button size="xl" className="w-full group text-lg h-14 bg-green-500 hover:bg-green-600 text-white shadow-lg" style={{ boxShadow: '0 4px 20px rgba(74, 222, 128, 0.5)'}}>
                RECEBER MATERIAL
                <ArrowRight className="ml-2 h-6 w-6 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </Link>
            <div className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                <ShieldCheck className="h-4 w-4 text-green-500" />
                <span>Compra 100% Segura | Garantia de 7 dias</span>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-center text-sm font-medium text-amber-600">
            <Zap className="mr-2 h-4 w-4 fill-amber-500" />
            Oferta por tempo LIMITADO!
          </div>
        </div>
      </div>
    </section>
  )
}
