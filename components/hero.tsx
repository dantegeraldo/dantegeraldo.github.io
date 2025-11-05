import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section id="inicio" className="min-h-screen flex items-center pt-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-5xl md:text-6xl font-bold text-balance">
                Olá, eu sou <span className="text-primary">Dante Geraldo</span>
              </h1>
              <h2 className="text-2xl md:text-3xl font-semibold text-muted-foreground">
                Desenvolvedor Full Stack Júnior
              </h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              De MasterSystem aos servidores de Tibia, da lan house ao desenvolvimento profissional. Transformo
              problemas complexos em soluções elegantes usando PHP, Python, JavaScript e SQL. Apaixonado por automação,
              otimização e por fazer a diferença no código e no churrasco.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
                <a href="#projetos">Ver Meus Projetos</a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary/50 hover:bg-primary/10 bg-transparent"
                asChild
              >
                <a href="#contato">Entre em Contato</a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com/dantegeraldo"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass rounded-lg hover:bg-primary/10 transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/in/dante-geraldo"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass rounded-lg hover:bg-primary/10 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:dante.caampos@gmail.com"
                className="p-3 glass rounded-lg hover:bg-primary/10 transition-colors"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right Column - Profile Image */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl" />
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary/30">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/programmer_upscayl_4x_remacri-copia.png-PrKkUYbJo3hodotWPcAeROfGibJ2zR.jpeg"
                  alt="Dante Geraldo"
                  width={400}
                  height={400}
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
