"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Lock } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    title: "Bot de Migração Automática",
    description:
      "Automação completa com Python + Selenium que migra usuários de plataforma legada para novo sistema. Resolve CAPTCHA via OCR (Tesseract), navega em iframes e trata elementos dinâmicos. Redução de 80% no tempo de resposta.",
    image: "/python-automation-bot-selenium-code-screen.jpg",
    tags: ["Python", "Selenium", "Tesseract OCR", "XPath", "Automação"],
    github: null,
    demo: null,
    confidential: true,
  },
  {
    title: "Otimização SQL Crítica",
    description:
      "Análise e refatoração de queries lentas usando EXPLAIN. Criação de índices compostos estratégicos que reduziram tempo de resposta de relatórios de 240s para menos de 5s (94% de melhoria), impactando 500+ usuários diários.",
    image: "/database-optimization-sql-performance-charts.jpg",
    tags: ["MySQL", "SQL", "Otimização", "Indexação", "Performance"],
    github: null,
    demo: null,
    confidential: true,
  },
  {
    title: "Sistema Tributário Legado",
    description:
      "Manutenção e desenvolvimento de funcionalidades em sistemas PHP com MySQL/SQL Server. Implementação de lógica de negócio, regras fiscais (ISS), integração SOAP/XML com sistemas governamentais (NFS-e, ABRASF).",
    image: "/tax-system-fiscal-software-interface.jpg",
    tags: ["PHP", "MySQL", "SOAP", "XML", "NFS-e", "Sistemas Legados"],
    github: null,
    demo: null,
    confidential: true,
  },
  {
    title: "Servidores de Jogos (Adolescência)",
    description:
      "Aos 10 anos, criei servidores privados de Tibia, Habbo, Ragnarok e MU Online. Aprendi sobre phpMyAdmin, MySQL, XAMPP, Apache, e design com Photoshop e Fireworks. Cheguei a ter 70+ players simultâneos com internet de 5MB!",
    image: "/retro-game-server-tibia-ragnarok-pixel-art.jpg",
    tags: ["MySQL", "phpMyAdmin", "XAMPP", "Apache", "Design"],
    github: null,
    demo: null,
    confidential: false,
  },
]

export function Projects() {
  return (
    <section id="projetos" className="py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            Projetos em <span className="text-primary">Destaque</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Dos servidores de jogos na adolescência às automações profissionais. Projetos que marcaram minha jornada.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="glass overflow-hidden group hover:border-primary/50 transition-all">
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                {project.confidential && (
                  <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 bg-background/90 rounded-full border border-primary/30">
                    <Lock className="h-3 w-3 text-primary" />
                    <span className="text-xs text-primary font-medium">Confidencial</span>
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-bold text-balance">{project.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{project.description}</p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  {project.confidential ? (
                    <div className="text-sm text-muted-foreground italic">
                      Código e demo não disponíveis por questões de sigilo empresarial
                    </div>
                  ) : (
                    <>
                      {project.github && (
                        <Button variant="outline" size="sm" className="gap-2 bg-transparent" asChild>
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4" />
                            Código
                          </a>
                        </Button>
                      )}
                      {project.demo && (
                        <Button size="sm" className="gap-2" asChild>
                          <a href={project.demo} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4" />
                            Ver Demo
                          </a>
                        </Button>
                      )}
                    </>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
