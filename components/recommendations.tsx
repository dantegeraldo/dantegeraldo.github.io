"use client"

import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Quote } from "lucide-react"

const recommendations = [
  {
    name: "João Silva",
    role: "Tech Lead na EtheriumTech",
    avatar: "/placeholder.svg?height=100&width=100",
    content:
      "Dante é um profissional dedicado e proativo. Sua evolução de Analista de Suporte para Desenvolvedor Full Stack demonstra sua capacidade de aprendizado e adaptação. Sempre disposto a ajudar a equipe.",
    initials: "JS",
  },
  {
    name: "Amanda Oliveira",
    role: "Product Manager na EtheriumTech",
    avatar: "/placeholder.svg?height=100&width=100",
    content:
      "Trabalhar com Dante é sempre produtivo. Ele não apenas resolve problemas técnicos, mas também busca entender o contexto do negócio. Sua automação com Python economizou horas da equipe.",
    initials: "AO",
  },
  {
    name: "Lucas Santos",
    role: "Senior Developer na EtheriumTech",
    avatar: "/placeholder.svg?height=100&width=100",
    content:
      "Dante tem uma curiosidade genuína por tecnologia que o diferencia. Sua otimização SQL que reduziu o tempo de resposta em 94% foi impressionante. Um desenvolvedor que realmente se importa com performance.",
    initials: "LS",
  },
]

export function Recommendations() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            O Que Dizem <span className="text-primary">Sobre Mim</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Feedback de colegas com quem tive o prazer de trabalhar e evoluir junto na EtheriumTech.
          </p>
        </div>

        {/* Recommendations Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {recommendations.map((rec, index) => (
            <Card key={index} className="glass p-6 space-y-4 hover:border-primary/50 transition-all relative">
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 opacity-10">
                <Quote className="h-12 w-12 text-primary" />
              </div>

              {/* Content */}
              <p className="text-muted-foreground leading-relaxed relative z-10">{rec.content}</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <Avatar>
                  <AvatarImage src={rec.avatar || "/placeholder.svg"} alt={rec.name} />
                  <AvatarFallback className="bg-primary/10 text-primary">{rec.initials}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{rec.name}</p>
                  <p className="text-sm text-muted-foreground">{rec.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
