import type { Job, Category } from "../types";

export const categories: Category[] = [
  { id: "all", name: "Todas as Vagas", iconName: "Briefcase" },
  { id: "tech", name: "Tecnologia", iconName: "Monitor" },
  { id: "design", name: "Design", iconName: "PenTool" },
  { id: "marketing", name: "Marketing", iconName: "Megaphone" },
  { id: "sales", name: "Vendas", iconName: "TrendingUp" },
];

export const mockJobs: Job[] = [
  {
    id: "1",
    title: "Desenvolvedor Frontend Sênior",
    company: "TechCorp Brasil",
    location: "São Paulo, SP (Híbrido)",
    categoryId: "tech",
    type: "Tempo Integral",
    description:
      "Procuramos um desenvolvedor frontend experiente para liderar a migração do nosso sistema legado para React e Tailwind CSS. Você trabalhará diretamente com o time de design e produto.",
    salary: "R$ 12.000 - R$ 15.000",
    postedAt: "Há 2 dias",
    logoUrl:
      "https://images.unsplash.com/photo-1549924231-f129b911e442?w=100&h=100&fit=crop&q=80",
  },
  {
    id: "2",
    title: "Product Designer Pleno",
    company: "Creative Labs",
    location: "Remoto",
    categoryId: "design",
    type: "Tempo Integral",
    description:
      "Buscamos um designer com forte senso estético para criar interfaces web e mobile que encantem nossos usuários. É necessário portfólio com foco em UI/UX.",
    salary: "R$ 8.000 - R$ 10.000",
    postedAt: "Há 5 dias",
    logoUrl:
      "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=100&h=100&fit=crop&q=80",
  },
  {
    id: "3",
    title: "Analista de Marketing Digital",
    company: "Growth Agency",
    location: "Rio de Janeiro, RJ (Presencial)",
    categoryId: "marketing",
    type: "Tempo Integral",
    description:
      "Responsável por gerenciar campanhas de performance no Google e Meta Ads. Necessário experiência prévia com e-commerce e análise de dados.",
    salary: "R$ 5.000 - R$ 7.000",
    postedAt: "Há 1 semana",
  },
  {
    id: "4",
    title: "Desenvolvedor Backend (Node.js)",
    company: "Fintech X",
    location: "Remoto",
    categoryId: "tech",
    type: "Tempo Integral",
    description:
      "Venha construir o futuro dos pagamentos digitais. Vaga para quem curte desafios de alta escalabilidade e arquitetura de microsserviços.",
    salary: "R$ 14.000 - R$ 18.000",
    postedAt: "Há 3 dias",
    logoUrl:
      "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=100&h=100&fit=crop&q=80",
  },
  {
    id: "5",
    title: "Executivo de Vendas B2B",
    company: "SaaS Solutions",
    location: "Curitiba, PR (Híbrido)",
    categoryId: "sales",
    type: "Tempo Integral",
    description:
      "Atuação na captação de clientes B2B (Inbound e Outbound). Experiência prévia em vendas de software será considerado um diferencial.",
    salary: "R$ 4.000 + Comissões",
    postedAt: "Hoje",
  },
  {
    id: "6",
    title: "UI Designer Júnior",
    company: "Startup Hub",
    location: "Remoto",
    categoryId: "design",
    type: "Estágio",
    description:
      "Oportunidade para quem está começando na área de design de interfaces. Aprenda com os melhores enquanto nos ajuda a criar componentes incríveis.",
    salary: "R$ 2.500",
    postedAt: "Há 1 dia",
  },
];
