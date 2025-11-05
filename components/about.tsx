"use client"

import { Card } from "@/components/ui/card"
import { Award, Briefcase, Code2, Flame } from "lucide-react"
import Image from "next/image"

const stats = [
  { label: "Anos de Experiência", value: "6+", icon: Briefcase },
  { label: "Projetos Entregues", value: "30+", icon: Code2 },
  { label: "Otimização SQL", value: "94%", icon: Award },
  { label: "Churrascos", value: "∞", icon: Flame },
]

export function About() {
  return (
    <section id="sobre" className="py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            Sobre <span className="text-primary">Mim</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Da curiosidade de criança aos desafios profissionais. Conheça minha jornada única.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-accent/20 rounded-2xl blur-3xl" />
              <div className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden border-2 border-primary/30">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/programmer_upscayl_4x_remacri-copia.png-PrKkUYbJo3hodotWPcAeROfGibJ2zR.jpeg"
                  alt="Dante Geraldo"
                  width={500}
                  height={500}
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">Do MasterSystem ao Full Stack</h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Olá! Sou Dante Geraldo, mais conhecido como Dantão. Tenho 28 anos, sou casado, pai de uma linda menina
                  de 4 anos, e moro em Taubaté-SP. Minha história com tecnologia começou aos 6 anos com um MasterSystem,
                  evoluiu para criar servidores piratas de Tibia e Ragnarok aos 10, e hoje sou Desenvolvedor Full Stack
                  Júnior na EtheriumTech.
                </p>
                <p>
                  Minha jornada profissional foi diversa: vendi CDs no Mercadão, fui jovem aprendiz na Honda, trabalhei
                  em fábrica, como garçom, e por quase 4 anos no Hospital Regional. Cada experiência me ensinou algo
                  valioso. Mas em 2023, tomei a decisão de largar tudo e ir atrás da minha verdadeira paixão:
                  tecnologia.
                </p>
                <p>
                  Hoje, otimizo queries SQL (94% de melhoria!), crio automações inteligentes com Python + Selenium, e
                  desenvolvo em sistemas legados com PHP e MySQL. Uso IA como ferramenta de aprendizado, não como
                  muleta. E nos fins de semana? Sou churrasqueiro a domicílio, porque código e churrasco têm algo em
                  comum: ambos precisam de dedicação e entrega do melhor.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="glass p-6 text-center hover:border-primary/50 transition-all">
                <div className="flex flex-col items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
