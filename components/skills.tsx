"use client"

import { Card } from "@/components/ui/card"
import { Code2, Database, Palette, Server, Wrench, Zap } from "lucide-react"

const skillCategories = [
  {
    title: "Frontend",
    icon: Code2,
    skills: [
      { name: "JavaScript", level: 85 },
      { name: "HTML/CSS", level: 90 },
      { name: "AJAX", level: 80 },
      { name: "DOM Manipulation", level: 85 },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "PHP", level: 88 },
      { name: "Python", level: 82 },
      { name: "Node.js", level: 75 },
      { name: "APIs RESTful", level: 80 },
    ],
  },
  {
    title: "Database",
    icon: Database,
    skills: [
      { name: "MySQL", level: 90 },
      { name: "SQL Server", level: 85 },
      { name: "SQL Optimization", level: 92 },
      { name: "DBeaver", level: 88 },
    ],
  },
  {
    title: "DevOps & Automação",
    icon: Zap,
    skills: [
      { name: "Python Selenium", level: 87 },
      { name: "OCR (Tesseract)", level: 80 },
      { name: "CI/CD", level: 75 },
      { name: "FileZilla", level: 85 },
    ],
  },
  {
    title: "Ferramentas",
    icon: Wrench,
    skills: [
      { name: "VS Code", level: 90 },
      { name: "Git/GitHub", level: 85 },
      { name: "Jira", level: 88 },
      { name: "SoapUI", level: 82 },
    ],
  },
  {
    title: "Design & Criatividade",
    icon: Palette,
    skills: [
      { name: "Photoshop", level: 85 },
      { name: "Fireworks", level: 80 },
      { name: "Design Responsivo", level: 87 },
      { name: "UI/UX", level: 78 },
    ],
  },
]

export function Skills() {
  return (
    <section className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            Habilidades <span className="text-primary">Técnicas</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Stack completo construído ao longo de anos de curiosidade, prática e aprendizado contínuo.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <Card key={index} className="glass p-6 space-y-4 hover:border-primary/50 transition-all">
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-foreground">{skill.name}</span>
                        <span className="text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
