export type Category = {
  id: string;
  name: string;
  slug: string;
  description?: string;
};

export type ProductBadge = "Novidade" | "Mais vendido" | "Promo";

export type Product = {
  id: string;
  name: string;
  slug: string;
  categorySlug: string;
  price: number;
  oldPrice?: number;
  description: string;
  benefits: string[];
  usage?: string;
  warnings?: string;
  tags: string[];
  badge?: ProductBadge;
  images: string[];
  bestSeller?: boolean;
};

export type Banner = {
  id: string;
  title: string;
  subtitle: string;
  ctaText: string;
  href: string;
};

export const categories: Category[] = [
  {
    id: "cat-supl",
    name: "Suplementos",
    slug: "suplementos",
    description: "Energia, performance e rotina em dia.",
  },
  {
    id: "cat-ema",
    name: "Emagrecimento",
    slug: "emagrecimento",
    description: "Foco, saciedade e resultados consistentes.",
  },
  {
    id: "cat-vit",
    name: "Vitaminas",
    slug: "vitaminas",
    description: "Micronutrientes para seu bem-estar.",
  },
  {
    id: "cat-est",
    name: "Estética",
    slug: "estetica",
    description: "Pele, cabelo e autoestima com glow.",
  },
  {
    id: "cat-skin",
    name: "Skincare",
    slug: "skincare",
    description: "Rotina simples, pele com viço.",
  },
  {
    id: "cat-acess",
    name: "Acessórios",
    slug: "acessorios",
    description: "Itens que facilitam sua rotina.",
  },
];

export const products: Product[] = [
  {
    id: "p1",
    name: "Creatina Gummy 3g",
    slug: "creatina-gummy-3g",
    categorySlug: "suplementos",
    price: 197,
    description:
      "Creatina em formato prático, ideal para rotina e performance. Use diariamente.",
    benefits: ["Apoio à performance", "Rotina prática", "Consistência"],
    usage: "Conforme recomendação do produto/profissional.",
    warnings: "Consulte profissional de saúde.",
    tags: ["creatina", "performance"],
    badge: "Novidade",
    images: ["/produtos/creatina-gummy.png"],
    bestSeller: true,
  },
  {
    id: "p2",
    name: "Termo Drinks",
    slug: "termo-drink-limonada-suica",
    categorySlug: "suplementos",
    price: 209.9,
    description:
      "Bebida termogênica em pó para apoio à rotina ativa e disposição.",
    benefits: ["Disposição", "Rotina ativa", "Sabor refrescante"],
    usage: "Diluir em água conforme recomendação do produto.",
    warnings: "Pode conter estimulantes. Evite à noite.",
    tags: ["energia", "rotina"],
    badge: "Promo",
    images: ["/produtos/termo-drink.png"],
    bestSeller: true,
  },
  {
    id: "p3",
    name: "Passa Tudo — Articula-Pro",
    slug: "passa-tudo-articula-pro",
    categorySlug: "vitaminas",
    price: 197,
    description:
      "Suporte para rotina e mobilidade com fórmula premium. Prático e fácil de incluir no dia a dia.",
    benefits: ["Rotina", "Bem-estar", "Consistência"],
    usage: "Conforme recomendação do produto.",
    warnings: "Não exceder a recomendação diária.",
    tags: ["rotina", "bem-estar"],
    images: ["/produtos/passa-tudo.png"],
    bestSeller: true,
  },
  {
    id: "p4",
    name: "Skin Fit",
    slug: "skin-fit-colageno-fitness",
    categorySlug: "estetica",
    price: 209.9,
    description:
      "Colágeno para rotina fitness, com foco em beleza e bem-estar. Ideal para quem quer consistência.",
    benefits: ["Apoio à pele", "Rotina", "Bem-estar"],
    usage: "Conforme recomendação do produto.",
    warnings: "Gestantes: consulte seu médico.",
    tags: ["beleza", "pele"],
    badge: "Mais vendido",
    images: ["/produtos/skin-fit.png"],
    bestSeller: true,
  },
  {
    id: "p5",
    name: "Secaps Black Chá",
    slug: "secaps-black",
    categorySlug: "emagrecimento",
    price: 209.9,
    description:
      "Fórmula premium para rotina ativa. Ideal para quem busca foco e consistência.",
    benefits: ["Rotina ativa", "Foco", "Disposição"],
    usage: "Conforme recomendação do produto.",
    warnings: "Pode conter estimulantes. Consulte profissional.",
    tags: ["foco", "rotina"],
    images: ["/produtos/secaps-black.png"],
    badge: "Promo",
    bestSeller: true,
  },
  {
    id: "p6",
    name: "Secaps Black (Cápsulas)",
    slug: "secaps-blackcapsula",
    categorySlug: "emagrecimento",
    price: 197,
    description:
      "Versão em cápsulas para rotina ativa. Prático e fácil de incluir no dia a dia.",
    benefits: ["Rotina ativa", "Foco", "Praticidade"],
    usage: "Conforme recomendação do produto.",
    warnings: "Pode conter estimulantes. Consulte profissional.",
    tags: ["foco", "praticidade"],
    images: ["/produtos/secaps-blackcapsula.png"],
    badge: "Novidade",
  },
  {
    id: "p7",
    name: "Fiber Mais",
    slug: "fiber-slim",
    categorySlug: "vitaminas",
    price: 209.9,
    description:
      "Suplemento de fibras para sua rotina. Prático e fácil de usar.",
    benefits: ["Rotina", "Bem-estar", "Consistência"],
    usage: "Conforme recomendação do produto.",
    warnings: "Aumente a ingestão de água.",
    tags: ["fibras", "rotina"],
    images: ["/produtos/fiber-slim.png"],
    badge: "Mais vendido",
    bestSeller: true,
  },
  {
    id: "p8",
    name: "Quero Mais",
    slug: "quero-plus-frutas-vermelhas",
    categorySlug: "emagrecimento",
    price: 209.9,
    description:
      "Bebida em pó para rotina e saciedade. Sabor frutas vermelhas.",
    benefits: ["Praticidade", "Rotina", "Saciedade"],
    usage: "Diluir em água conforme recomendação do produto.",
    warnings: "Verifique alergênicos no rótulo.",
    tags: ["rotina", "saciedade"],
    images: ["/produtos/quero-plus.png"],
    bestSeller: true,
  },
  {
    id: "p9",
    name: "Calminol Gel Creme para Massagem 200g",
    slug: "calminol-gel-creme-200g",
    categorySlug: "estetica",
    price: 197,
    description:
      "Gel creme para massagem com sensação refrescante. Ideal para autocuidado e rotina de bem-estar.",
    benefits: ["Sensação refrescante", "Autocuidado", "Bem-estar"],
    usage: "Aplicar e massagear conforme necessidade.",
    warnings: "Uso externo. Evite contato com os olhos.",
    tags: ["massagem", "bem-estar"],
    badge: "Novidade",
    images: ["/produtos/calminol.png"],
  },
  {
    id: "p10",
    name: "Clarize — Clareador Íntimo 60ml",
    slug: "clarize-clareador-intimo-60ml",
    categorySlug: "estetica",
    price: 209.9,
    description:
      "Clareador íntimo para cuidado diário com textura leve e sensorial premium.",
    benefits: ["Rotina de cuidado", "Textura leve", "Confiança"],
    usage: "Conforme recomendação do produto.",
    warnings: "Uso externo. Interrompa em caso de irritação.",
    tags: ["cuidado", "íntimo"],
    badge: "Mais vendido",
    images: ["/produtos/clarize.png"],
    bestSeller: true,
  },
  {
    id: "p11",
    name: "Intifeme — Spray Íntimo 30ml",
    slug: "intifeme-spray-intimo-30ml",
    categorySlug: "estetica",
    price: 209.9,
    description:
      "Spray íntimo para cuidado e conforto, ideal para levar na bolsa e manter a rotina em dia.",
    benefits: ["Praticidade", "Rotina", "Conforto"],
    usage: "Conforme recomendação do produto.",
    warnings: "Uso externo. Interrompa em caso de irritação.",
    tags: ["praticidade", "íntimo"],
    badge: "Promo",
    images: ["/produtos/intifeme.png"],
  },
  {
    id: "p12",
    name: "Intimasc — Spray Íntimo 30ml",
    slug: "intimasc-spray-intimo-30ml",
    categorySlug: "estetica",
    price: 209.9,
    description:
      "Spray íntimo para cuidado e conforto no dia a dia, com sensorial premium.",
    benefits: ["Praticidade", "Conforto", "Rotina"],
    usage: "Conforme recomendação do produto.",
    warnings: "Uso externo. Interrompa em caso de irritação.",
    tags: ["praticidade", "íntimo"],
    badge: "Novidade",
    images: ["/produtos/intimasc.png"],
  },
  {
    id: "p13",
    name: "Celuglow — Creme Anticelulite 200g",
    slug: "celuglow-creme-anticelulite-200g",
    categorySlug: "estetica",
    price: 209.9,
    description:
      "Creme anticelulite para rotina de cuidados, com textura cremosa e sensorial premium.",
    benefits: ["Rotina de cuidado", "Pele mais lisa", "Autocuidado"],
    usage: "Aplicar e massagear conforme recomendação do produto.",
    warnings: "Uso externo. Evite contato com os olhos.",
    tags: ["anticelulite", "autocuidado"],
    badge: "Mais vendido",
    images: ["/produtos/celuglow.png"],
    bestSeller: true,
  },
  {
    id: "p14",
    name: "Toop Cor — Suplemento Alimentar Líquido 30ml",
    slug: "toop-cor-suplemento-liquido-30ml",
    categorySlug: "vitaminas",
    price: 197,
    description:
      "Suplemento alimentar líquido para rotina diária. Prático para levar e usar.",
    benefits: ["Praticidade", "Rotina", "Consistência"],
    usage: "Conforme recomendação do produto.",
    warnings: "Consulte profissional de saúde.",
    tags: ["rotina", "suplemento"],
    badge: "Promo",
    images: ["/produtos/toop-cor.png"],
  },
  {
    id: "p15",
    name: "Creagym 200g",
    slug: "creagym-200g",
    categorySlug: "suplementos",
    price: 197,
    description: "Creatina em pó para rotina e performance.",
    benefits: ["Performance", "Força", "Consistência"],
    usage: "Conforme recomendação do produto/profissional.",
    warnings: "Consulte profissional de saúde.",
    tags: ["creatina", "performance"],
    badge: "Novidade",
    images: ["/produtos/crea%20gym.png"],
    bestSeller: true,
  },
  {
    id: "p16",
    name: "Neumax Drops 30ml",
    slug: "neumax-drops-30ml",
    categorySlug: "vitaminas",
    price: 197,
    description: "Extrato concentrado em gotas para rotina diária.",
    benefits: ["Praticidade", "Rotina", "Consistência"],
    usage: "Conforme recomendação do produto.",
    warnings: "Consulte profissional de saúde.",
    tags: ["gotas", "rotina"],
    badge: "Promo",
    images: ["/produtos/neumaxdrops.png"],
  },
  {
    id: "p17",
    name: "Long Beauty",
    slug: "long-beauty",
    categorySlug: "estetica",
    price: 197,
    description: "Suplemento em cápsulas para rotina de beleza.",
    benefits: ["Beleza", "Rotina", "Bem-estar"],
    usage: "Conforme recomendação do produto.",
    warnings: "Consulte profissional de saúde.",
    tags: ["beleza", "rotina"],
    badge: "Mais vendido",
    images: ["/produtos/long%20beauty.png"],
    bestSeller: true,
  },
  {
    id: "p18",
    name: "Secaps Max",
    slug: "secaps-max",
    categorySlug: "emagrecimento",
    price: 197,
    description: "Fórmula para rotina ativa e consistência.",
    benefits: ["Rotina ativa", "Foco", "Consistência"],
    usage: "Conforme recomendação do produto.",
    warnings: "Pode conter estimulantes. Consulte profissional.",
    tags: ["foco", "rotina"],
    badge: "Novidade",
    images: ["/produtos/secaps-black.png"],
  },
];

export const banners: Banner[] = [
  {
    id: "b1",
    title: "Linha premium com envio rápido",
    subtitle: "Monte sua rotina e finalize no WhatsApp em 1 minuto.",
    ctaText: "Comprar no WhatsApp",
    href: "/catalogo",
  },
  {
    id: "b2",
    title: "Mais vendidos da semana",
    subtitle: "Seleção com alta procura e resultados consistentes.",
    ctaText: "Ver mais vendidos",
    href: "/catalogo?ordem=mais-vendidos",
  },
  {
    id: "b3",
    title: "Estética & skincare com glow",
    subtitle: "Rotina simples, pele com viço e acabamento premium.",
    ctaText: "Ver estética",
    href: "/catalogo?categoria=estetica",
  },
];

export const getProductBySlug = (slug: string) =>
  products.find((p) => p.slug === slug);

export const getCategoryBySlug = (slug: string) =>
  categories.find((c) => c.slug === slug);

export const bestSellers = products
  .filter((p) => p.bestSeller)
  .slice(0, 8);
