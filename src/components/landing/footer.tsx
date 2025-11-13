import { Logo } from "@/components/logo"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full py-6 bg-secondary">
      <div className="container flex flex-col items-center justify-between gap-4 px-4 md:px-6 md:flex-row">
        <Logo />
        <p className="text-sm text-muted-foreground">
          © {currentYear} Inglês Divertido. Todos os direitos reservados.
        </p>
        <div className="flex items-center gap-4">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground">Termos de Uso</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground">Política de Privacidade</a>
        </div>
      </div>
    </footer>
  )
}
