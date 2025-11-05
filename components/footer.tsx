import { Github, Linkedin, Mail, Instagram } from "lucide-react"

const footerLinks = {
  navigation: [
    { label: "Início", href: "#inicio" },
    { label: "Sobre", href: "#sobre" },
    { label: "Experiência", href: "#experiencia" },
    { label: "Projetos", href: "#projetos" },
    { label: "Contato", href: "#contato" },
  ],
  social: [
    { icon: Github, href: "https://github.com/dantegeraldo", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com/in/dante-geraldo", label: "LinkedIn" },
    { icon: Mail, href: "mailto:dante.caampos@gmail.com", label: "Email" },
    { icon: Instagram, href: "https://instagram.com/dantegeraldo", label: "Instagram" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Dante Geraldo</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Desenvolvedor Full Stack Júnior apaixonado por resolver problemas, otimizar sistemas e criar automações
              inteligentes. Do código ao churrasco, sempre entregando o melhor.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="font-semibold">Navegação</h4>
            <nav className="flex flex-col gap-2">
              {footerLinks.navigation.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-semibold">Redes Sociais</h4>
            <div className="flex gap-3">
              {footerLinks.social.map((social, index) => {
                const Icon = social.icon
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 glass rounded-lg hover:bg-primary/10 transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Dante Geraldo. Feito com dedicação e café.</p>
            <div className="flex gap-6">
              <span className="text-muted-foreground/60">Taubaté, SP - Brasil</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
