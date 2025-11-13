import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { ArrowRight } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-16 sm:top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-center relative">
        <div className="absolute left-4">
            <Logo />
        </div>
        <Button asChild className="hidden sm:flex group bg-green-600 hover:bg-green-700 text-white shadow-lg">
          <a href="#comprar">
            COMPRAR AGORA
            <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </Button>
      </div>
    </header>
  )
}
