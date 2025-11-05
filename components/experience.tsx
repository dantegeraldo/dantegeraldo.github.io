"use client"

import { Card } from "@/components/ui/card"
import { Briefcase, Calendar } from "lucide-react"

const experiences = [
  {
    title: "Desenvolvedor Full Stack Júnior",
    company: "EtheriumTech",
    period: "Mai 2025 - Presente",
    description:
      "Desenvolvimento e manutenção de sistemas legados PHP com MySQL/SQL Server. Implementação de lógica de negócio, regras fiscais e integração com sistemas governamentais.",
    achievements: [
      "Otimizei consultas SQL críticas reduzindo tempo de resposta em 94% (de 240s para <5s)",
      "Desenvolvi automação Python + Selenium que reduziu tempo de resposta em 80%",
      "Implementei funcionalidades em sistemas tributários com integração SOAP/XML (NFS-e)",
      "Atuo em sprints ágeis com dailies, code review e deploy em teste/produção",
    ],
  },
  {
    title: "Analista de Suporte Pleno",
    company: "EtheriumTech",
    period: "Nov 2024 - Abr 2025",
    description:
      "Resolução de tickets N2/N3 para 200+ usuários finais em sistemas tributários e ERP. Criação de relatórios SQL e treinamento de equipe.",
    achievements: [
      "Alcancei 95% de conformidade com SLA em tickets complexos",
      "Criei 10+ relatórios SQL para métricas operacionais, reduzindo trabalho manual em 60%",
      "Treinei novo membro da equipe em procedimentos técnicos e arquitetura de sistemas",
      "Identifiquei e resolvi proativamente gargalos de sistema",
    ],
  },
  {
    title: "Analista de Suporte Júnior",
    company: "EtheriumTech",
    period: "Jan 2023 - Out 2024",
    description:
      "Suporte L1/L2 para sistemas tributários e ERP. Atendimento direto a usuários finais e resolução de problemas técnicos.",
    achievements: [
      "Atendi 10+ tickets diários com 85% de taxa de resolução",
      "Mantive 95% de satisfação do cliente apoiando 200+ usuários finais",
      "Desenvolvi script com 20+ mensagens pré-formatadas, reduzindo tempo de resposta em 40%",
      "Depurei integrações SOAP/XML usando SoapUI",
    ],
  },
  {
    title: "Auxiliar de Dispensário de Medicamentos",
    company: "Hospital Regional do Vale do Paraíba",
    period: "Abr 2019 - Jan 2023",
    description:
      "Gestão de estoque de medicamentos em 6 centros de distribuição. Controle rigoroso de substâncias controladas e atendimento a pacientes.",
    achievements: [
      "Gerenciei estoque de 200+ medicamentos com 99,8% de precisão",
      "Zero erros no manuseio de substâncias controladas ao longo de 3+ anos",
      "Treinei 5+ novos funcionários em procedimentos técnicos",
      "Implementei melhorias que reduziram tempo de dispensação em 25%",
    ],
  },
]

export function Experience() {
  return (
    <section id="experiencia" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            Experiência <span className="text-primary">Profissional</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Da Honda ao Hospital, do Suporte ao Desenvolvimento. Uma jornada de aprendizado e evolução constante.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary/20 hidden md:block" />

            {/* Experience Items */}
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="relative">
                  {/* Timeline Dot */}
                  <div className="absolute left-8 top-6 w-4 h-4 bg-primary rounded-full border-4 border-background hidden md:block transform -translate-x-1/2" />

                  {/* Content */}
                  <Card className="glass p-6 md:ml-16 hover:border-primary/50 transition-all">
                    <div className="space-y-4">
                      {/* Header */}
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                        <div>
                          <h3 className="text-xl font-bold text-balance">{exp.title}</h3>
                          <div className="flex items-center gap-2 text-primary mt-1">
                            <Briefcase className="h-4 w-4" />
                            <span className="font-medium">{exp.company}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span className="text-sm">{exp.period}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground leading-relaxed">{exp.description}</p>

                      {/* Achievements */}
                      <div className="space-y-2">
                        <p className="text-sm font-semibold text-foreground">Principais Conquistas:</p>
                        <ul className="space-y-1">
                          {exp.achievements.map((achievement, achIndex) => (
                            <li key={achIndex} className="text-sm text-muted-foreground flex items-start gap-2">
                              <span className="text-primary mt-1">•</span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
