import React from "react";
import { motion } from "framer-motion";
import {
  Github,
  Mail,
  MapPin,
  GraduationCap,
  Briefcase,
  Code2,
  Smartphone,
  Server,
  ExternalLink,
} from "lucide-react";

const projects = [
  {
    title: "User API",
    description:
      "API REST para gerenciamento de usuários, com foco em organização de rotas, operações CRUD e estruturação backend.",
    tech: ["Node.js", "JavaScript", "API REST"],
    link: "https://github.com/S4antiago33/user-api",
  },
  {
    title: "Projeto Final CheapTech",
    description:
      "Projeto FullStack com foco em integração entre serviços e construção de solução prática para aplicação real.",
    tech: ["FullStack", "React Native", "Backend"],
    link: "https://github.com/S4antiago33/projeto-final-cheptech",
  },
  {
    title: "MyFood API",
    description:
      "Backend voltado para aplicação de alimentação e marketplace, incluindo endpoints e organização de regras de negócio.",
    tech: ["Node.js", "API REST", "Backend"],
    link: "https://github.com/S4antiago33/myfood-API",
  },
  {
    title: "My Food Mobile",
    description:
      "Aplicação mobile conectada a serviços backend, com foco em experiência do usuário e integração entre camadas.",
    tech: ["React Native", "Mobile", "Integração API"],
    link: "https://github.com/S4antiago33/my-food-mobile",
  },
  {
    title: "Pokedex Java API",
    description:
      "Projeto em Java inspirado no universo Pokémon, com foco em consumo e organização de dados via API.",
    tech: ["Java", "API", "POO"],
    link: "https://github.com/S4antiago33/pokedexJava-API",
  },
  {
    title: "Snake Game",
    description:
      "Implementação do clássico jogo da cobrinha para prática de lógica, estrutura de estados e interação.",
    tech: ["JavaScript", "Lógica", "Jogo"],
    link: "https://github.com/S4antiago33/snake-game",
  },
];

const skills = {
  backend: ["Java", "Node.js", "PHP", "APIs REST"],
  frontend: [
    "React",
    "React Native",
    "TypeScript",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
  ],
  tools: ["Git", "GitHub", "Docker"],
  learning: ["AWS", "Gradle"],
};

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mb-8">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-slate-600">{description}</p>
      )}
    </div>
  );
}

function SkillPill({ children }) {
  return (
    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700 shadow-sm">
      {children}
    </span>
  );
}

function Card({ children, className = "" }) {
  return (
    <div className={`rounded-3xl border border-slate-200 bg-white ${className}`}>
      {children}
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/60 via-transparent to-emerald-100/50" />

        <div className="relative mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 shadow-sm">
                <Code2 className="mr-2 h-4 w-4" />
                Desenvolvedor FullStack Júnior
              </div>

              <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Luis Eduardo
                <span className="block text-slate-700">de Lima Santiago</span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                Estudante de <strong>Engenharia de Software na UniEVANGÉLICA</strong>,
                com formação <strong>FullStack de 600 horas</strong> pela Academia do
                Desenvolvedor e experiência com <strong>APIs REST, aplicações web e mobile</strong>.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-600">
                <div className="inline-flex items-center rounded-full bg-white px-4 py-2 shadow-sm ring-1 ring-slate-200">
                  <MapPin className="mr-2 h-4 w-4" />
                  Anápolis, Goiás
                </div>
                <div className="inline-flex items-center rounded-full bg-white px-4 py-2 shadow-sm ring-1 ring-slate-200">
                  <GraduationCap className="mr-2 h-4 w-4" />
                  Engenharia de Software
                </div>
                <div className="inline-flex items-center rounded-full bg-white px-4 py-2 shadow-sm ring-1 ring-slate-200">
                  <Briefcase className="mr-2 h-4 w-4" />
                  Ex-Pontes Tech
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="https://github.com/S4antiago33"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-2xl bg-slate-900 px-6 py-4 text-base font-medium text-white shadow-lg transition hover:opacity-90"
                >
                  <Github className="mr-2 h-5 w-5" />
                  Ver GitHub
                </a>

                <a
                  href="mailto:luiseduardosantiago2006@gmail.com"
                  className="inline-flex items-center rounded-2xl border border-slate-300 bg-white px-6 py-4 text-base font-medium text-slate-900 transition hover:bg-slate-50"
                >
                  <Mail className="mr-2 h-5 w-5" />
                  Entrar em contato
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="rounded-4xl bg-white/90 shadow-2xl backdrop-blur">
                <div className="p-8">
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-slate-900 text-3xl font-bold text-white shadow-lg">
                    LS
                  </div>
                  <h3 className="mt-6 text-center text-2xl font-bold">Resumo rápido</h3>
                  <div className="mt-6 space-y-4 text-sm text-slate-600">
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <p className="font-semibold text-slate-900">Stack principal</p>
                      <p className="mt-1">
                        Java, Node.js, React, React Native, TypeScript e JavaScript.
                      </p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <p className="font-semibold text-slate-900">Foco</p>
                      <p className="mt-1">
                        Backend, APIs REST, interfaces modernas e integração entre sistemas.
                      </p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <p className="font-semibold text-slate-900">Objetivo</p>
                      <p className="mt-1">
                        Atuar em projetos desafiadores e evoluir como engenheiro de software.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10">
        <SectionTitle
          eyebrow="Sobre mim"
          title="Construindo experiência com projetos reais e aprendizado contínuo"
          description="Uma apresentação objetiva, profissional e alinhada ao tipo de portfólio que recrutadores gostam de ver."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="shadow-sm">
            <div className="p-8 text-slate-600 leading-8">
              Sou desenvolvedor FullStack em início de carreira, apaixonado por tecnologia,
              desenvolvimento de software e construção de soluções que unam boa experiência
              de uso com organização técnica. Atualmente curso
              <strong className="text-slate-900"> Engenharia de Software na UniEVANGÉLICA</strong>
              e venho consolidando minha base em desenvolvimento web, mobile e backend.
            </div>
          </Card>

          <Card className="shadow-sm">
            <div className="p-8 text-slate-600 leading-8">
              Também concluí uma formação
              <strong className="text-slate-900"> FullStack de 600 horas pela Academia do Desenvolvedor</strong>,
              onde desenvolvi projetos completos e aprofundei conhecimentos em APIs REST,
              frontend, integração entre sistemas e boas práticas de código. Tive ainda
              experiência na <strong className="text-slate-900">Pontes Tech</strong>, empresa de São Paulo
              voltada à realocação de desenvolvedores.
            </div>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10">
        <SectionTitle
          eyebrow="Tecnologias"
          title="Ferramentas que fazem parte da minha stack"
          description="Organizadas por área para facilitar a leitura de recrutadores e líderes técnicos."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <Card className="shadow-sm">
            <div className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <Server className="h-5 w-5" />
                <h3 className="text-lg font-semibold">Backend</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.backend.map((item) => (
                  <SkillPill key={item}>{item}</SkillPill>
                ))}
              </div>
            </div>
          </Card>

          <Card className="shadow-sm">
            <div className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <Code2 className="h-5 w-5" />
                <h3 className="text-lg font-semibold">Frontend</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.frontend.map((item) => (
                  <SkillPill key={item}>{item}</SkillPill>
                ))}
              </div>
            </div>
          </Card>

          <Card className="shadow-sm">
            <div className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <Smartphone className="h-5 w-5" />
                <h3 className="text-lg font-semibold">Ferramentas</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.tools.map((item) => (
                  <SkillPill key={item}>{item}</SkillPill>
                ))}
              </div>
            </div>
          </Card>

          <Card className="shadow-sm">
            <div className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <GraduationCap className="h-5 w-5" />
                <h3 className="text-lg font-semibold">Estudando</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.learning.map((item) => (
                  <SkillPill key={item}>{item}</SkillPill>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10">
        <SectionTitle
          eyebrow="Projetos"
          title="Projetos em destaque"
          description="Selecionei projetos que demonstram backend, mobile, integração com APIs e lógica de programação."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <Card className="group h-full shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="flex h-full flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold text-slate-900">{project.title}</h3>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>

                  <p className="mt-4 flex-1 text-sm leading-7 text-slate-600">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <SkillPill key={item}>{item}</SkillPill>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10">
        <div className="rounded-4xl border border-slate-200 bg-slate-900 text-white shadow-2xl">
          <div className="p-10 sm:p-12">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">
                  Contato
                </p>
                <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                  Vamos construir algo juntos
                </h2>
                <p className="mt-4 max-w-2xl text-slate-300 leading-8">
                  Estou aberto a oportunidades para atuar com desenvolvimento FullStack,
                  backend, APIs REST e aplicações mobile.
                </p>
              </div>

              <div className="space-y-4 rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
                <a
                  href="mailto:luiseduardosantiago2006@gmail.com"
                  className="flex items-center gap-3 rounded-2xl bg-white/5 p-4 transition hover:bg-white/10"
                >
                  <Mail className="h-5 w-5" />
                  <span>luiseduardosantiago2006@gmail.com</span>
                </a>
                <a
                  href="https://github.com/S4antiago33"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl bg-white/5 p-4 transition hover:bg-white/10"
                >
                  <Github className="h-5 w-5" />
                  <span>github.com/S4antiago33</span>
                </a>
                <div className="flex items-center gap-3 rounded-2xl bg-white/5 p-4">
                  <MapPin className="h-5 w-5" />
                  <span>Anápolis, Goiás - Brasil</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
