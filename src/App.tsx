import { useState, useCallback, type CSSProperties, type SyntheticEvent } from "react";
import "./App.css";
import { WineCard } from "./WineCard";

const imageFallback = (event: SyntheticEvent<HTMLImageElement>) => {
  if (event.currentTarget.src.endsWith("/favicon.svg")) return;
  event.currentTarget.src = "/favicon.svg";
  event.currentTarget.classList.add("image-fallback");
};

const PAL = {
  champagne: {
    a: "#8b6914",
    b: "#c4982a",
    c: "#fbf3dc",
    accent: "#c4982a",
    cardBg: "linear-gradient(145deg,#fefaf0 0%,#fbf3dc 100%)",
    text: "#4a3608",
    grad: "linear-gradient(150deg,#2c1e00 0%,#5a3c08 55%,#7a5514 100%)",
  },
  bordeaux: {
    a: "#6b0f0f",
    b: "#991b1b",
    c: "#fdf0f0",
    accent: "#991b1b",
    cardBg: "linear-gradient(145deg,#fefafa 0%,#fdf0f0 100%)",
    text: "#3d0707",
    grad: "linear-gradient(150deg,#1e0000 0%,#5c0a0a 55%,#7f1d1d 100%)",
  },
  bourgogne: {
    a: "#5c0f2a",
    b: "#8b1a45",
    c: "#fdf0f5",
    accent: "#8b1a45",
    cardBg: "linear-gradient(145deg,#fefbfc 0%,#fdf0f5 100%)",
    text: "#360817",
    grad: "linear-gradient(150deg,#1e0009 0%,#4c0a1e 55%,#7a1a38 100%)",
  },
  rhone: {
    a: "#3a5c1a",
    b: "#4e7a24",
    c: "#f0f8ea",
    accent: "#4e7a24",
    cardBg: "linear-gradient(145deg,#fbfef7 0%,#f0f8ea 100%)",
    text: "#1e3208",
    grad: "linear-gradient(150deg,#0a1e02 0%,#2a4a0a 55%,#3d6314 100%)",
  },
  languedoc: {
    a: "#7a4a0a",
    b: "#b36b14",
    c: "#fbf3e8",
    accent: "#b36b14",
    cardBg: "linear-gradient(145deg,#fefaf4 0%,#fbf3e8 100%)",
    text: "#422206",
    grad: "linear-gradient(150deg,#1e0d00 0%,#5c3005 55%,#7a4010 100%)",
  },
  loire: {
    a: "#0e4a5c",
    b: "#146b82",
    c: "#ebf5f9",
    accent: "#146b82",
    cardBg: "linear-gradient(145deg,#f7fcfd 0%,#ebf5f9 100%)",
    text: "#062c38",
    grad: "linear-gradient(150deg,#001a24 0%,#083648 55%,#0e4d63 100%)",
  },
};
type Palette = (typeof PAL)[keyof typeof PAL];
type RegionView = {
  id: keyof typeof PAL;
  name: string;
  wineRegion: string;
  emoji: string;
  tag: string;
  intro: string;
  facts: string[];
  sell: string;
  producer: string;
  producerNote: string;
  products: WineProduct[];
};

type WineProduct = {
  name: string;
  regiao?: string;
  sub: string;
  blend: string;
  aging: string;
  abv: string;
  scores: string;
  desc: string;
  type: "red" | "white" | "sparkling";
};

function withRegion(regiao: string, products: Array<Omit<WineProduct, "regiao"> & { regiao?: string }>): WineProduct[] {
  return products.map((product) => ({ ...product, regiao: product.regiao ?? regiao }));
}

const regionVars = (pal: Palette): CSSProperties =>
  ({
    "--region-grad": pal.grad,
    "--region-card-bg": pal.cardBg,
    "--region-accent": pal.accent,
    "--region-soft": pal.c,
    "--region-text": pal.text,
  }) as CSSProperties;

type TerroirCard = {
  icon: string;
  title: string;
  summary: string;
  bullets: string[];
};

type RegionStudy = {
  marker: {
    left: number;
    top: number;
    label: string;
    note: string;
  };
  zoom: {
    position: string;
    scale: number;
  };
  terroir: {
    climate: TerroirCard;
    soil: TerroirCard;
    relief: TerroirCard;
    style: TerroirCard;
  };
  concepts: Array<{
    title: string;
    detail: string;
  }>;
};

/* ── Full portfolio from images ──────────────────────────────── */
const REGIONS: RegionView[] = [
  {
    id:"champagne", name:"Champagne", wineRegion:"Champagne", emoji:"🥂", tag:"Luxo e exclusividade",
    intro:"O espumante mais prestigiado do mundo. Denominação de origem exclusiva — método champenoise, região fria, acidez vibrante e finesse incomparável.",
    facts:["Castas: Pinot Noir · Pinot Meunier · Chardonnay","Segunda fermentação em garrafa (méthode champenoise)","Blanc de Blancs: 100% Chardonnay — máxima elegância","Região ao norte de Paris, latitude 49°N — limite da viticultura"],
    sell:"Quando você abre uma Champagne, está servindo a bebida que definiu o conceito de luxo no vinho.",
    producer:"Barons de Rothschild Champagne",
    producerNote:"União inédita das casas Mouton, Lafite e Clarke em 2005. Primeiro projeto conjunto da família Rothschild focado em Grands e Premiers Crus, com estilo de elegância e pureza.",
    products: withRegion("Champagne", [
      {name:"Champagne BPR Brut Concordia",sub:"Champagne AOC",blend:"60% Chardonnay e 40% Pinot Noir",aging:"6 a 7 meses em borras finas",abv:"12,0%",scores:"JS 93 · CSWWC 2023 Ouro · Drinks Business Asia 2023 Ouro",desc:"Equilibrado e elegante. Acidez viva, perlage fina e persistente. A entrada ideal no portfólio BPR.",type:"sparkling"},
      {name:"Champagne BPR Brut Rosé",sub:"Champagne AOC",blend:"94% Chardonnay e 6% Pinot Noir",aging:"6 a 7 meses em borras finas",abv:"12,0%",scores:"JS 93 · WE 92 · WS 91",desc:"Delicado e frutado. Framboesa e morango com frescor mineral. Referência para presentes corporativos.",type:"sparkling"},
      {name:"Champagne BPR Blanc de Blancs",sub:"Champagne AOC",blend:"100% Chardonnay",aging:"6 a 7 meses em borras finas",abv:"12,0%",scores:"",desc:"Máxima expressão do Chardonnay champenois. Cítrico, mineral, tensão na finalização.",type:"sparkling"},
      {name:"Champagne BPR Brut Nature",sub:"Champagne AOC",blend:"60% Chardonnay e 40% Pinot Noir",aging:"5 a 7 meses em borras finas",abv:"12,0%",scores:"JS 93 · Falstaff 93 · Wine Advocate 91",desc:"Zero dosagem. Pureza total do terroir. Para clientes que valorizam autenticidade acima de tudo.",type:"sparkling"},
      {name:"Champagne BPR Rare Collec. Blanc de Blancs 2013",sub:"Champagne — Millésimé",blend:"100% Chardonnay",aging:"12 meses em borras finas",abv:"12,0%",scores:"JS 94 · Wine Advocate 94",desc:"Cuvée de prestígio com complexidade e longevidade excepcionais.",type:"sparkling"},
      {name:"Champagne BPR Rare Collec. Blanc de Blancs 2014",sub:"Champagne — Millésimé",blend:"100% Chardonnay",aging:"8 meses em borras finas",abv:"12,5%",scores:"Wine Advocate 94",desc:"Safra premiada. Frescor e mineralidade com estrutura para guarda.",type:"sparkling"},
    ]),
  },
  {
    id:"bordeaux", name:"Bordeaux", wineRegion:"Bordeaux", emoji:"🏰", tag:"A maior denominação do mundo",
    intro:"106.000 ha, 65 AOCs. Margem Esquerda (Cabernet) versus Margem Direita (Merlot). A capital mundial do vinho de guarda, com o portfólio mais amplo desta ferramenta.",
    facts:["Château: vinhedo único, engarrafado na propriedade","Margem Esquerda: cascalho → Cabernet Sauvignon dominante","Margem Direita: argilo-calcário → Merlot dominante","Classificação de 1855 ainda vigente para o Médoc"],
    sell:"Bordeaux é onde o conceito de 'Château' nasceu — cada garrafa carrega a identidade única de um vinhedo específico.",
    producer:"Angélus · FLV (Maison Bouey) · Múltiplos châteaux independentes",
    producerNote:"Do Grand Cru Classé A de Saint-Émilion aos Premiers Grands Crus do Médoc — Mouton Rothschild, Margaux, Haut-Brion, Lynch-Bages. Amplitude de portfólio sem igual.",
    products: withRegion("Bordeaux", [
      {name:"Château Angélus",sub:"Saint-Émilion 1er Grand Cru Classé A",blend:"50% Merlot · 50% Cab. Franc",aging:"12 meses em barrica francesa",abv:"13,0%",scores:"JS 99 · RP 97 · Decanter 97",desc:"Ícone absoluto. Encostas sul, argilo-calcário. Sensual, profundo, tanino sedoso.",type:"red"},
      {name:"Tempo d'Angélus",sub:"Saint-Émilion AOC",blend:"95% Merlot · 5% Cab. Franc",aging:"18 meses em barricas novas de carvalho francês",abv:"12,5%",scores:"JS 93",desc:"Segundo vinho com alma própria. Acessível sem perder a elegância da casa.",type:"red"},
      {name:"Nº 3 d'Angélus",sub:"Saint-Émilion Grand Cru",blend:"50% Merlot · 50% Cab. Franc",aging:"12 meses em barricas de carvalho francês",abv:"13,0%",scores:"",desc:"Entrada no universo Angélus. Frutas vermelhas maduras, estrutura média.",type:"red"},
      {name:"Château Mouton Rothschild 2023",sub:"Pauillac — 1er Grand Cru Classé",blend:"Cab. Sauvignon · Merlot · Cab. Franc",aging:"19 a 22 meses em barricas novas de carvalho",abv:"13,5%",scores:"",desc:"Um dos cinco Premiers Grands Crus do Médoc. Símbolo de prestígio mundial.",type:"red"},
      {name:"Château Margaux",sub:"Margaux — 1er Grand Cru Classé",blend:"Cab. Sauv. · Merlot · Cab. Franc · Petit Verdot",aging:"Entre 18 e 24 meses em barricas de carvalho francês",abv:"13,5%",scores:"",desc:"O mais floral dos Premiers Crus. Elegância incomparável.",type:"red"},
      {name:"Château Haut-Brion",sub:"Bordeaux",blend:"Cab. Sauvignon · Merlot · Cab. Franc",aging:"—",abv:"14,0%",scores:"",desc:"Premier Grand Cru de Pessac-Léognan. Único dos Premiers fora do Médoc.",type:"red"},
      {name:"Château Lynch-Bages",sub:"Bordeaux — Pauillac",blend:"Cab. Sauvignon · Merlot · Cab. Franc · Petit Verdot",aging:"Maturado por 18 meses em barricas de carvalho francês",abv:"14,5%",scores:"",desc:"5ème Grand Cru Classé com desempenho de segundo ou terceiro. Pauillac clássico.",type:"red"},
      {name:"Château Pontet-Canet",sub:"Bordeaux — Pauillac",blend:"Cab. Sauvignon · Merlot · Cab. Franc · Petit Verdot",aging:"Maturado por 18 meses em barricas de carvalho francês",abv:"13,5%",scores:"",desc:"5ème Grand Cru Classé de Pauillac. Reconhecido por qualidade acima da classificação.",type:"red"},
      {name:"Château Brown Pessac-Léognan 2015",sub:"Pessac-Léognan — Cru Classé de Graves",blend:"55% Cab. Sauv. · 40% Merlot · 5% Petit Verdot",aging:"15 meses em barricas de carvalho francês",abv:"14,0%",scores:"JS 93 · Decanter 92 · WE 92",desc:"Fresco, mineral, notas de tabaco. Excelente custo-benefício entre os Crus Classés.",type:"red"},
      {name:"Château Chasse-Spleen Moulis AOC",sub:"Moulis — Cru Bourgeois Exceptionnel",blend:"50% Cab. Sauv. · 42% Merlot · 5% Petit Verdot · 3% Cab. Franc",aging:"12 a 18 meses em barricas de carvalho",abv:"14,0%",scores:"",desc:"Intensidade de Cru Classé sem o preço. Especiarias, cassis, estrutura firme.",type:"red"},
      {name:"Sarget de Gruaud Larose Saint-Julien 2016",sub:"Saint-Julien AOC",blend:"51% Cab. Sauv. · 31% Merlot · 6% Cab. Franc",aging:"14 meses em barricas de carvalho",abv:"14,0%",scores:"",desc:"Segundo vinho do 2ème Grand Cru Classé Gruaud Larose. Clássico e elegante.",type:"red"},
      {name:"Château Cantenac Brown Margaux AOC",sub:"Margaux — Grand Cru Classé",blend:"69% Cab. Sauvignon · 28% Merlot · 3% Cab. Franc",aging:"Em barricas de carvalho francês",abv:"14,0%",scores:"",desc:"Grand Cru Classé de Margaux. Perfil clássico, florido e elegante.",type:"red"},
      {name:"Château D'Issan Grand Cru Classé en 1855",sub:"Margaux — Grand Cru Classé",blend:"Merlot · Cab. Sauvignon",aging:"Envelhece em barris de carvalho francês",abv:"13,0%",scores:"",desc:"3ème Grand Cru Classé de Margaux. Château histórico do século XII.",type:"red"},
      {name:"La Dame de Malescot A.O.C Margaux 2015",sub:"Margaux AOC",blend:"Cab. Sauvignon e Merlot",aging:"Passagem por barrica de 12 a 14 meses",abv:"14,5%",scores:"",desc:"Segundo vinho do 3ème Grand Cru Classé Malescot-Saint-Exupéry. Elegância marcante.",type:"red"},
      {name:"Blason d'Issan A.O.C Margaux",sub:"Margaux AOC",blend:"80% Malbec · 8% Cab. Franc · 8% Cab. Sauvignon · 4% Malbec",aging:"14 a 16 meses em barricas de carvalho francês, sendo 1/3 novas",abv:"13,0%",scores:"",desc:"Segundo vinho do Château d'Issan. Perfil floral e estruturado.",type:"red"},
      {name:"Château Du Tertre Margaux AOC",sub:"Margaux — 5ème Grand Cru Classé",blend:"Cab. Sauvignon · Cab. Franc · Merlot · Petit Verdot",aging:"—",abv:"13,5%",scores:"",desc:"5ème Grand Cru Classé de Margaux. Elegante e aromático.",type:"red"},
      {name:"Château Desmirail Margaux AOC 2018",sub:"Margaux — 3ème Grand Cru Classé",blend:"Cab. Sauvignon · Merlot · Petit Verdot",aging:"—",abv:"14,0%",scores:"",desc:"3ème Grand Cru Classé. Estrutura clássica de Margaux.",type:"red"},
      {name:"Château Lagrange Saint-Julien AOC 2018",sub:"Saint-Julien — 3ème Grand Cru Classé",blend:"100% Malbec",aging:"12 meses em barricas de carvalho francês e americano",abv:"14,5%",scores:"",desc:"3ème Grand Cru Classé de Saint-Julien. Aromatic e estruturado.",type:"red"},
      {name:"Château Gloria Saint-Julien AOC",sub:"Saint-Julien AOC",blend:"68% Cab. Sauvignon · 23% Merlot · 4% Cab. Franc · 5% Petit Verdot",aging:"14 meses em barricas de carvalho",abv:"14,5%",scores:"",desc:"Saint-Julien de excelência sem classificação formal — qualidade de Cru Classé.",type:"red"},
      {name:"Le Petit Ducru de Ducru-Beaucaillou Saint-Julien",sub:"Saint-Julien AOC",blend:"Merlot e Cab. Sauvignon",aging:"12 meses em barricas de carvalho francês",abv:"14,5%",scores:"",desc:"Segundo vinho do 2ème Grand Cru Classé Ducru-Beaucaillou.",type:"red"},
      {name:"Le Petit Lion du Marquis de Las Cases A.O.C",sub:"Saint-Julien AOC",blend:"54% Merlot · 42,5% Cab. Sauvignon · 2,5% Cab. Franc · 1% Petit Verdot",aging:"12 meses em barricas de carvalho",abv:"13,5%",scores:"",desc:"Segundo vinho do Léoville-Las Cases. Elegância e longevidade de Saint-Julien.",type:"red"},
      {name:"Château Léoville-Las Cases",sub:"Saint-Julien — 2ème Grand Cru Classé",blend:"Cab. Sauvignon · Merlot · Cab. Franc",aging:"—",abv:"13,5%",scores:"",desc:"Super-segundo de Saint-Julien. Considerado por muitos como Premier Cru de qualidade.",type:"red"},
      {name:"Château Canon A.O.C Saint-Émilion Gd Cru Classé",sub:"Saint-Émilion — 1er Grand Cru Classé B",blend:"72% Merlot e 28% Cab. Franc",aging:"—",abv:"14,5%",scores:"",desc:"1er Grand Cru Classé B de Saint-Émilion. Potência e finesse em equilíbrio.",type:"red"},
      {name:"Château La Tour Figeac",sub:"Saint-Émilion Grand Cru Classé",blend:"Cab. Franc e Merlot",aging:"—",abv:"14,5%",scores:"",desc:"Grand Cru Classé de Saint-Émilion. Terroir de argila e areia.",type:"red"},
      {name:"Château Lilan-Ladouys 2013",sub:"Bordeaux",blend:"Merlot · Cab. Sauvignon · Petit Verdot · Cab. Franc",aging:"Estagia em barricas de carvalho por 15 meses",abv:"14,0%",scores:"",desc:"Saint-Estèphe de estrutura marcante e perfil clássico do Médoc.",type:"red"},
      {name:"La Devise Lilian Ladouys",sub:"Bordeaux",blend:"Merlot · Cab. Sauvignon · Petit Verdot · Cab. Franc",aging:"Estagia em barricas de carvalho por 15 meses",abv:"13,0%",scores:"",desc:"Segundo vinho de Lilian-Ladouys. Approachable e frutado.",type:"red"},
      {name:"Château Tour de Pez A.O.C Saint-Estèphe",sub:"Saint-Estèphe — Cru Bourgeois",blend:"Merlot · Cab. Sauvignon · Petit Verdot",aging:"14 meses em barricas de carvalho francês",abv:"13,0%",scores:"",desc:"Cru Bourgeois de Saint-Estèphe. Estrutura firme e acidez refrescante.",type:"red"},
      {name:"Château Montrose",sub:"Bordeaux — Saint-Estèphe",blend:"64% Cab. Sauv. · 30% Merlot · 5% Cab. Franc · 1% Petit Verdot",aging:"18 meses em barricas de carvalho (60% novas)",abv:"14,0%",scores:"",desc:"2ème Grand Cru Classé de Saint-Estèphe. Poder e longevidade incomparáveis.",type:"red"},
      {name:"Château Smith Haut-Lafitte",sub:"Bordeaux — Pessac-Léognan",blend:"Blend",aging:"18 meses em barricas de carvalho",abv:"14,0%",scores:"",desc:"Grand Cru Classé de Graves em Pessac-Léognan. Biorracha e bioquímica no campo.",type:"red"},
      {name:"Château La Réserve de Malartic Pessac-Léognan",sub:"Bordeaux — Pessac-Léognan",blend:"45% Merlot · 45% Cab. Sauv. · 8% Cab. Franc · 2% Petit Verdot",aging:"15 meses em barricas de carvalho",abv:"14,5%",scores:"",desc:"Segundo vinho do Grand Cru Classé Malartic-Lagravière. Elegância de Graves.",type:"red"},
      {name:"Château Bouscaut Pessac-Léognan AOC 2018",sub:"Pessac-Léognan — Grand Cru Classé",blend:"100% Cab. Sauvignon",aging:"12 meses em barricas de carvalho francês e americano",abv:"14,5%",scores:"",desc:"Grand Cru Classé de Graves. Único tinto da classificação 100% Cab. Sauvignon.",type:"red"},
      {name:"Château Latour-Martillac Pessac-Léognan AOC 2018",sub:"Pessac-Léognan — Grand Cru Classé",blend:"65% Malbec e 35% Cab. Sauvignon",aging:"12 meses em barricas de carvalho francês e americano",abv:"13,5%",scores:"",desc:"Grand Cru Classé de Graves. Vinhos brancos e tintos de excelência.",type:"red"},
      {name:"La Closerie de Camensac Haut-Médoc 2018",sub:"Haut-Médoc AOC",blend:"60% Cab. Sauvignon e 40% Merlot",aging:"—",abv:"13,5%",scores:"",desc:"Segundo vinho do 5ème Grand Cru Classé Camensac. Qualidade e acessibilidade.",type:"red"},
      {name:"Château Camensac Haut-Médoc AOC 2016",sub:"Haut-Médoc — 5ème Grand Cru Classé",blend:"55% Cab. Sauvignon e 45% Merlot",aging:"6 meses em barricas de carvalho francês",abv:"13,5%",scores:"",desc:"5ème Grand Cru Classé de Haut-Médoc. Clássico e bem estruturado.",type:"red"},
      {name:"Château Les Grands Chênes Médoc AOC 2018",sub:"Haut-Médoc AOC",blend:"60% Merlot e 40% Cab. Sauvignon",aging:"16 meses em barricas de carvalho",abv:"14,0%",scores:"",desc:"Cru Bourgeois Supérieur de Haut-Médoc. Frutado e equilibrado.",type:"red"},
      {name:"Château Cantemerle Haut-Médoc AOC",sub:"Haut-Médoc — 5ème Grand Cru Classé",blend:"64% Cab. Sauv. · 27% Merlot · 5% Cab. Franc · 4% Petit Verdot",aging:"12 meses em barricas de carvalho",abv:"13,0%",scores:"",desc:"5ème Grand Cru Classé. Elegante e floral para o Médoc.",type:"red"},
      {name:"Les Allées de Cantemerle",sub:"Bordeaux AOC",blend:"Cab. Sauvignon · Merlot",aging:"12 meses em barricas de carvalho",abv:"13,0%",scores:"",desc:"Segundo vinho do Château Cantemerle. Acessível com DNA de Grand Cru Classé.",type:"red"},
      {name:"Les Tours de Beaumont Haut-Médoc",sub:"Haut-Médoc AOC",blend:"55% Cab. Sauvignon e 45% Merlot",aging:"12 meses em barricas de carvalho francês",abv:"13,5%",scores:"",desc:"Cru Bourgeois de Haut-Médoc. Frutado, redondo e de fácil venda.",type:"red"},
      {name:"Château Sociando-Mallet Haut-Médoc",sub:"Haut-Médoc AOC",blend:"55% Cab. Sauv. · 40% Merlot · 5% Cab. Franc",aging:"12 a 15 meses em barrica de carvalho",abv:"13,5%",scores:"",desc:"Cru Bourgeois de reputação elevadíssima, superando muitos Crus Classés.",type:"red"},
      {name:"Haut-Médoc de Pedesclaux",sub:"Haut-Médoc AOC",blend:"Cab. Sauvignon e Merlot",aging:"—",abv:"—",scores:"",desc:"Segundo vinho do 5ème Grand Cru Classé Pédesclaux. Acessível.",type:"red"},
      {name:"Château La Chandellière Médoc AOC 2015",sub:"Médoc AOC",blend:"60% Cab. Sauv. · 35% Merlot · 5% Cab. Franc",aging:"12 meses em barricas de carvalho francês",abv:"14,0%",scores:"",desc:"Médoc de boa estrutura e acessibilidade para o dia a dia.",type:"red"},
      {name:"Château Lamothe-Bergeron Haut-Médoc AOC",sub:"Haut-Médoc AOC",blend:"60% Merlot e 40% Cab. Sauvignon",aging:"12 a 16 meses em barricas de carvalho",abv:"13,5%",scores:"",desc:"Cru Bourgeois de Haut-Médoc. Equilíbrio entre fruta e estrutura.",type:"red"},
      {name:"Chapelle de Potensac A.O.C Médoc",sub:"Médoc AOC",blend:"59% Merlot · 25% Cab. Sauv. · 16% Cab. Franc",aging:"12 meses em barricas de carvalho francês",abv:"13,8%",scores:"",desc:"Segundo vinho do Château Potensac. Médoc de boa relação qualidade-preço.",type:"red"},
      {name:"Château Marjosse Bordeaux 2018",sub:"Bordeaux AOC",blend:"80% Malbec · 8% Cab. Franc · 8% Cab. Sauv. · 4% Malbec",aging:"12 meses em barricas de carvalho (50% novas)",abv:"14,0%",scores:"",desc:"Bordeaux de vinicultor Pierre Lurton (Cheval Blanc). Charme e acessibilidade.",type:"red"},
      {name:"Château Puygueraud Francs-Côtes-de-Bordeaux",sub:"Francs-Côtes-de-Bordeaux AOC",blend:"80% Merlot · 15% Cab. Franc · 5% Malbec",aging:"12 a 16 meses em barrica de carvalho",abv:"14,5%",scores:"",desc:"Côtes de Bordeaux de caráter marcante. Merlot dominante com frescor de altitude.",type:"red"},
      {name:"Château D'Aiguilhe Castillon-Côtes-de-Bordeaux 2018",sub:"Castillon-Côtes-de-Bordeaux AOC",blend:"65% Malbec e 35% Cab. Sauvignon",aging:"12 meses em barricas de carvalho francês e americano",abv:"14,5%",scores:"",desc:"Côtes de Bordeaux do grupo Stephan von Neipperg (Canon-La-Gaffelière).",type:"red"},
      {name:"Château Lanessan A.O.C Haut-Médoc 2015",sub:"Haut-Médoc AOC",blend:"58% Cab. Sauvignon · 35% Merlot · 7% Petit Verdot",aging:"12 meses em barricas de carvalho francês",abv:"13,5%",scores:"",desc:"Cru Bourgeois histórico de Haut-Médoc. Estrutura clássica.",type:"red"},
      {name:"Château De La Cour D'Argent A.O.C Bordeaux",sub:"Bordeaux Supérieur AOC",blend:"Merlot · Cab. Sauvignon · Cab. Franc",aging:"12 meses em barricas de carvalho francês",abv:"12,5%",scores:"",desc:"Bordeaux Supérieur de boa acessibilidade e potencial de guarda.",type:"red"},
      {name:"Château Fontenil Fronsac",sub:"Fronsac AOC",blend:"Merlot",aging:"Maturado em barricas de carvalho francês",abv:"13,5%",scores:"",desc:"Fronsac de Michel Rolland. Merlot puro com refinamento de consultor célebre.",type:"red"},
      {name:"Château Francs Magnus",sub:"Bordeaux AOC",blend:"90% Merlot e 10% Cab. Franc",aging:"Parcialmente estagiado em barricas de carvalho por 10 meses",abv:"14,0%",scores:"",desc:"Bordeaux de encanto acessível. Merlot dominante com frescor.",type:"red"},
      {name:"Château German",sub:"Bordeaux AOC",blend:"Merlot · Cab. Franc · Cab. Sauvignon",aging:"10 meses em barricas de carvalho francês",abv:"13,5%",scores:"",desc:"Bordeaux familiar de boa estrutura e frescor.",type:"red"},
      {name:"Château Sénejac AOC",sub:"Haut-Médoc AOC",blend:"Cab. Sauvignon · Merlot · Cab. Franc",aging:"12 a 15 meses em barricas de carvalho francês",abv:"13,0%",scores:"",desc:"Cru Bourgeois Supérieur. Médoc de caráter suave e acessível.",type:"red"},
      {name:"Château La Fleur de Bouard Lalande-de-Pomerol 2018",sub:"Lalande-de-Pomerol AOC",blend:"85% Merlot · 14% Cab. Franc · 4% Cab. Sauvignon",aging:"18 a 24 meses em barricas de carvalho",abv:"14,0%",scores:"",desc:"Vinícola de Hubert de Bouard (Angélus). Luxo de Lalande de Pomerol.",type:"red"},
      {name:"Cuvée Privée Château Dauzac",sub:"Margaux AOC",blend:"Cab. Sauvignon e Merlot",aging:"14 a 16 meses em barricas de carvalho francês",abv:"14,0%",scores:"",desc:"Cuvée exclusiva do 5ème Grand Cru Classé Dauzac. Margaux com elegância.",type:"red"},
      {name:"Cuvée Privée Château Faugères",sub:"Saint-Émilion Grand Cru",blend:"85% Merlot · 10% Cab. Franc · 5% Cab. Sauvignon",aging:"14 meses em barricas de carvalho francês",abv:"14,0%",scores:"",desc:"Cuvée privada do Grand Cru Classé Faugères. Saint-Émilion potente.",type:"red"},
      {name:"Cuvée Privée Château La Gaffelière",sub:"Saint-Émilion Grand Cru",blend:"85% Merlot e 15% Cab. Sauvignon",aging:"12 meses em barris de carvalho francês",abv:"14,0%",scores:"",desc:"Cuvée privada do 1er Grand Cru Classé B La Gaffelière. Elegância de Saint-Émilion.",type:"red"},
      {name:"Cuvée Privée Château Marlatic-Lagravière",sub:"Pessac-Léognan — Grand Cru Classé",blend:"85% Merlot · 30% Cab. Sauvignon · 5% Cab. Franc",aging:"—",abv:"14,0%",scores:"",desc:"Cuvée privada do Grand Cru Classé Malartic-Lagravière.",type:"red"},
      {name:"Symphonie de Haut-Peyraguey Sauternes",sub:"Sauternes AOC",blend:"Sémillon e Sauvignon Blanc",aging:"18 meses de maturação em barricas",abv:"13,0%",scores:"",desc:"Sauternes de Premier Cru Classé. Bortritis nobre, mel e frutas exóticas.",type:"white"},
    ]),
  },
  {
    id:"bourgogne", name:"Borgonha", wineRegion:"Borgonha", emoji:"🏆", tag:"O vinhedo como identidade",
    intro:"O que define a qualidade é o climat. Regional → Village → Premier Cru → Grand Cru. Côte de Nuits para tintos, Côte de Beaune para brancos e tintos elegantes.",
    facts:["33 Grand Crus, maioria na Côte d'Or","662 Premiers Crus classificados","Quanto mais alto na colina, maior o potencial","Côte de Nuits: Pinot Noir · Côte de Beaune: Chardonnay"],
    sell:"Na Borgonha, duas garrafas do mesmo village podem ser completamente diferentes — o que importa é o climat específico.",
    producer:"Vignobles & Vins Picard — Jules Descombins",
    producerNote:"Maison com vinhos nas sub-regiões mais nobres: Volnay, Pommard, Nuits-Saint-Georges, Chassagne-Montrachet, Saint-Aubin. Expressão fiel de cada climat.",
    products: withRegion("Borgonha", [
      {name:"Jules Descombins Chardonnay 2022",sub:"Bourgogne AOC",blend:"100% Chardonnay",aging:"Fermentado sobre borras finas mexendo diariamente",abv:"A pesquisar",scores:"",desc:"Maçã, pêra, mineralidade leve. Entrada elegante e didática na Borgonha.",type:"white"},
      {name:"Jules Descombins Pinot Noir 2022",sub:"Bourgogne AOC",blend:"100% Pinot Noir",aging:"Sobre borras finas em cubas de inox durante 9 a 11 meses",abv:"A pesquisar",scores:"",desc:"Cereja, framboesa, notas terrosas. Leve — ideal para introduzir clientes ao estilo borgonhês.",type:"red"},
      {name:"Jules Côte de Nuits Villages 2022",sub:"Côte de Nuits Villages AOC",blend:"100% Pinot Noir",aging:"Maturação em barricas de carvalho com 2,3 anos",abv:"A pesquisar",scores:"",desc:"Mais estrutura e complexidade que o Bourgogne. Caráter terroso e especiado.",type:"red"},
      {name:"Jules Descombins Volnay 2023",sub:"Volnay — Côte de Beaune",blend:"100% Pinot Noir",aging:"Barricas de carvalho durante 13 a 15 meses",abv:"A pesquisar",scores:"",desc:"Delicadeza máxima. Floral, sedoso, perfumado. O lado mais feminino do Pinot Noir.",type:"red"},
      {name:"Jules Descombins Pommard 2023",sub:"Pommard — Côte de Beaune",blend:"100% Pinot Noir",aging:"Barricas de carvalho durante 13 a 15 meses",abv:"A pesquisar",scores:"",desc:"Taninos presentes, estrutura marcante. O Pinot Noir mais robusto da Côte de Beaune.",type:"red"},
      {name:"Jules Descombins Nuits-Saint-Georges 2022",sub:"Nuits-Saint-Georges — Côte de Nuits",blend:"100% Pinot Noir",aging:"Barricas de carvalho durante 10 meses, com 30% de barrica nova",abv:"A pesquisar",scores:"",desc:"Power e elegância de Nuits-Saint-Georges. Taninos sólidos com fruta densa.",type:"red"},
      {name:"Jules Descombins Condrieu Archipel Etoiles",regiao:"Rhône",sub:"Condrieu AOC — Rhône",blend:"100% Viognier",aging:"Estagia 10 a 12 meses sobre borras finas",abv:"A pesquisar",scores:"",desc:"Condrieu de Viognier — perfume explosivo de pêssego e flor de laranjeira.",type:"white"},
      {name:"Bourgogne Chardonnay Au Pied du Mont Chauve",sub:"Bourgogne AOC — Côte de Beaune",blend:"Chardonnay",aging:"Em barris de tonéis por 12 meses e finalizado em tanques por 6 meses",abv:"A pesquisar",scores:"WE 88",desc:"Borgonha de boa acessibilidade com maturação mista. Fresco e mineral.",type:"white"},
      {name:"Chassagne-Montrachet 1er Cru Clos Saint Jean",sub:"Chassagne-Montrachet 1er Cru",blend:"Chardonnay",aging:"Sobre borras de 18 meses, incluindo 12 meses em barris de carvalho",abv:"A pesquisar",scores:"WE 93 · Guide Vert RVF 93",desc:"Premier Cru vizinho ao Montrachet. Untuoso, mineral, finalização longa.",type:"white"},
      {name:"Chassagne-Montrachet 1er Cru Au Pied du Mont",sub:"Chassagne-Montrachet 1er Cru",blend:"Pinot Noir",aging:"Envelhecimento por 15 meses e 12 meses em barricas de carvalho francês",abv:"A pesquisar",scores:"WE 94 · JS 91 · La Revue du Vin de France 92",desc:"Premier Cru tinto de Chassagne. Pinot Noir com profundidade e mineralidade.",type:"red"},
      {name:"Saint-Aubin Premier Cru Le Charmois",sub:"Saint-Aubin 1er Cru — Côte de Beaune",blend:"Chardonnay",aging:"Sobre borras de 18 meses, incluindo 12 meses em barris de carvalho",abv:"A pesquisar",scores:"WE 93 · JS 91",desc:"Premier Cru branco de Saint-Aubin. Alternativa elegante e mais acessível ao Chassagne.",type:"white"},
      {name:"Saint-Aubin Premier Cru Les Charmois (Pinot Noir)",sub:"Saint-Aubin 1er Cru — Côte de Beaune",blend:"Pinot Noir",aging:"Envelhecimento por 15 meses e 12 meses em barricas de carvalho francês",abv:"A pesquisar",scores:"WE 94 · JS 91",desc:"Premier Cru tinto de Saint-Aubin. Delicado e floral.",type:"red"},
      {name:"Jules Descombins Chassagne-Montrachet 2022",sub:"Chassagne-Montrachet AOC",blend:"100% Pinot Noir",aging:"Em barricas de carvalho logo após o término da fermentação alcoólica",abv:"A pesquisar",scores:"",desc:"Village de Chassagne-Montrachet. Pinot de finesse e caráter frutal.",type:"red"},
    ]),
  },
  {
    id:"rhone", name:"Vale do Rhône", wineRegion:"Rhône", emoji:"🌿", tag:"GSM e Châteauneuf-du-Pape",
    intro:"Os vinhos mais intensos da França. Corte GSM e o prestígio absoluto de Châteauneuf-du-Pape. Quatro produtores distintos desta região no portfólio.",
    facts:["GSM: Grenache + Syrah + Mourvèdre","Châteauneuf-du-Pape: até 18 castas autorizadas","Galets roulés retêm o calor solar nas vinhas","Quatro produtores de Rhône no portfólio"],
    sell:"Châteauneuf-du-Pape é o nome mais reconhecível do Rhône — e temos três expressões distintas desta appellation.",
    producer:"Cellier des Princes · Domaine de Cristia · Domaine St Patrice",
    producerNote:"Cooperativa histórica fundada em 1925 e dois domaines familiares com perfis enológicos completamente distintos. Mais o Condrieu de Jules Descombins.",
    products: withRegion("Rhône", [
      {name:"AOP Côtes du Rhône Sceau du Prince",sub:"Côtes du Rhône AOC",blend:"Grenache 80% · Syrah 15% · Mourvèdre 5%",aging:"6 meses em tanques de concreto",abv:"14,5%",scores:"Concours Avignon — Ouro",desc:"Entrada acessível e premiada. Fruta vermelha madura, especiarias, corpo médio-alto.",type:"red"},
      {name:"IGP Vaucluse Les Armes des Princes",sub:"IGP Vaucluse",blend:"Grenache 70% · Syrah · Caladoc · Carignan 30%",aging:"9 meses em concreto + 3 meses em garrafa",abv:"14,5%",scores:"G&G 2024 — Ouro",desc:"Rústico e mediterrâneo. Blend de terroir, ideal para restaurantes.",type:"red"},
      {name:"Blason du Prince Châteauneuf-du-Pape AOP",sub:"Châteauneuf-du-Pape AOC",blend:"Grenache 90% · Mourvèdre 5% · Syrah 5%",aging:"8 a 12 meses em tanques de concreto",abv:"16,0%",scores:"JS 90 · Féminolises — Ouro",desc:"Potente e especiado, longa finalização. Grenache dominante sobre galets roulés.",type:"red"},
      {name:"Châteauneuf-du-Pape Cristia Collection AOC",sub:"Châteauneuf-du-Pape AOC",blend:"70% Grenache · 25% Syrah · 15% Mourvèdre",aging:"18 meses em tanques de concreto",abv:"14,5%",scores:"",desc:"Domaine familiar modernizado. Maior Syrah gera mais estrutura e perfil vertical.",type:"red"},
      {name:"Côtes du Rhône La Jardinière Reserve AOC",sub:"Côtes du Rhône AOC",blend:"60% Syrah e 40% Grenache",aging:"12 meses em tanques de concreto e carvalho",abv:"13,5%",scores:"",desc:"Côtes du Rhône de Syrah dominante — mais escuro e especiado que o Grenache.",type:"red"},
      {name:"Côtes-du-Rhône Domaine St Patrice",sub:"Côtes-du-Rhône AOC",blend:"Grenache · Mourvèdre · Syrah",aging:"Envelhecimento em tanques de concreto e 14 meses em carvalho",abv:"—",scores:"Bettane+Desseauve 15,5/20",desc:"Vieilles Vignes de Châteauneuf. Intensidade e complexidade de vinhas velhas.",type:"red"},
      {name:"Châteauneuf-du-Pape Domaine St Patrice",sub:"Châteauneuf-du-Pape AOC",blend:"Grenache · Mourvèdre · Syrah",aging:"Envelhecimento em cubas de concreto e barris de carvalho francês 14 meses",abv:"—",scores:"RP 92–94 · WE 96",desc:"Châteauneuf-du-Pape de Vieilles Vignes. Máxima expressão do domaine.",type:"red"},
      {name:"Clos Saint Patrice Monopole",sub:"Châteauneuf-du-Pape AOC",blend:"Grenache e Mourvèdre",aging:"Envelhecimento em tanques de concreto por 14 meses",abv:"—",scores:"Bettane+D 17,5 · WE 96",desc:"Clos de proprietário único (monopole). Complexidade máxima da appellation.",type:"red"},
    ]),
  },
  {
    id:"languedoc", name:"Languedoc-Roussillon", wineRegion:"Languedoc", emoji:"☀️", tag:"A melhor relação custo-benefício",
    intro:"A região que mais produz vinho na França. Porta de entrada ideal para o portfólio francês — castas internacionais e tradicionais com excelente acessibilidade.",
    facts:["IGP Pays d'Oc: castas internacionais, estilo acessível","AOC Languedoc: blends mediterrâneos de caráter","Côtes de Gascogne: Sauvignon Blanc refrescante","Melhor custo-benefício do portfólio francês"],
    sell:"Para clientes que querem vinho francês sem o preço da Borgonha ou Bordeaux, o Languedoc é a resposta perfeita.",
    producer:"Joseph Castan · Vignobles Crocodile Style",
    producerNote:"Joseph Castan: tradição mediterrânea iniciada no início do século XX. Crocodile Style: garrafas de design moderno para o mercado on-trade.",
    products: withRegion("Languedoc", [
      {name:"Elegance Sauvignon",sub:"Languedoc AOC",blend:"100% Sauvignon",aging:"As borras finas são reintroduzidas ao final da fermentação",abv:"11,5%",scores:"",desc:"Fresco, herbáceo, cítrico. Branco de verão para restaurantes e abertura de jantar.",type:"white"},
      {name:"Elegance Pinot Noir",sub:"Languedoc AOC",blend:"100% Pinot Noir",aging:"O vinho estagia parcialmente em carvalho por alguns meses",abv:"13,5%",scores:"",desc:"Pinot do sul — mais encorpado que o borgonhês. Versátil e fácil de vender.",type:"red"},
      {name:"Elegance Malbec",sub:"Languedoc AOC",blend:"100% Malbec",aging:"8 a 12 meses em tanques de concreto",abv:"13,5%",scores:"",desc:"Malbec francês — a origem da uva. Mais seco e mineral que o argentino.",type:"red"},
      {name:"Chardonnay La Bourgade — Joseph Castan Pays d'Oc",sub:"IGP Pays d'Oc",blend:"100% Chardonnay",aging:"Envelhecimento suave na madeira para adicionar volume e complexidade",abv:"13,0%",scores:"",desc:"Maçã assada, baunilha leve, volume em boca.",type:"white"},
      {name:"Pinot Noir La Bourgade — Joseph Castan Pays d'Oc",sub:"IGP Pays d'Oc",blend:"100% Pinot Noir",aging:"Envelhecimento suave na madeira para adicionar volume e complexidade",abv:"12,5%",scores:"",desc:"Pinot Noir do sul com toque de madeira suave. Acessível e versátil.",type:"red"},
      {name:"Crocodile Style White AOP",sub:"Côtes de Gascogne AOC",blend:"100% Sauvignon",aging:"Borras finas são reintroduzidas no final da fermentação",abv:"—",scores:"",desc:"Garrafa de design marcante para o on-trade. Sauvignon fresco e aromático.",type:"white"},
      {name:"Crocodile Style Rosé AOP",sub:"Costieres de Nîmes AOC",blend:"60% Grenache · 40% Syrah",aging:"A fermentação ocorre em baixa temperatura",abv:"—",scores:"",desc:"Rosé de garrafa elegante. Morango e framboesa com final refrescante.",type:"white"},
    ]),
  },
  {
    id:"loire", name:"Vale do Loire", wineRegion:"Loire", emoji:"🌊", tag:"O jardim da França",
    intro:"Sauvignon Blanc de Sancerre, Chenin Blanc versátil e Cabernet Franc elegante. A uva Sauvignon nasceu aqui, não na Nova Zelândia.",
    facts:["Sancerre: referência mundial de Sauvignon Blanc","Chenin Blanc: seco, doce ou espumante","Crémant de Loire: método champenoise","Cabernet Franc: Chinon e Bourgueil"],
    sell:"O Loire produz os melhores Sauvignon Blancs do mundo — é lá que a casta nasceu, antes de viajar para Nova Zelândia e Chile.",
    producer:"Vignobles & Vins Picard",
    producerNote:"Loiseau Rare Crémant de Loire — alternativa premium à Champagne pelo método champenoise a um terço do preço.",
    products: withRegion("Loire", [
      {name:"Espumante Loiseau Rare AOC Crémant de Loire",sub:"Crémant de Loire AOC",blend:"Chardonnay · Cab. Franc · Chenin Blanc",aging:"Método tradicional (champenoise)",abv:"12,5%",scores:"",desc:"Espumante pelo método champenoise. Alternativa elegante à Champagne a um terço do preço.",type:"sparkling"},
    ]),
  },
];

type WineProductWithRegion = WineProduct & { regiao: string };

const vinhos = REGIONS.flatMap((region) => region.products);

function getVinhosPorRegiao(regiao: string): WineProductWithRegion[] {
  return vinhos.filter((vinho): vinho is WineProductWithRegion => vinho.regiao === regiao);
}

const REGION_STUDY: Record<keyof typeof PAL, RegionStudy> = {
  champagne: {
    marker: { left: 58.5, top: 24.0, label: "Champagne", note: "Reims · Épernay" },
    zoom: { position: "59% 24%", scale: 1.54 },
    terroir: {
      climate: {
        icon: "❄️",
        title: "Clima",
        summary: "Frio continental com influência atlântica. Safra curta e maturação lenta preservam acidez e tensão.",
        bullets: ["Temperaturas baixas e risco de geada", "Maturação lenta com colheita precoce", "Acidez alta e frescor como assinatura"],
      },
      soil: {
        icon: "🪨",
        title: "Solo",
        summary: "Giz, calcário e marl criam drenagem natural, reserva hídrica e a sensação de mineralidade.",
        bullets: ["Subsolo de giz com boa retenção de água", "Margas e calcário fino em Côte des Blancs", "Textura mineral que sustenta o estilo"],
      },
      relief: {
        icon: "⛰️",
        title: "Relevo",
        summary: "Encostas suaves e orientação favorável ao sul e sudeste, com foco em proteção e exposição solar.",
        bullets: ["Montagne de Reims e Côte des Blancs", "Exposição que ajuda a amadurecer sem perder nervo", "Microvariações de parcela fazem diferença"],
      },
      style: {
        icon: "🥂",
        title: "Estilo resultante",
        summary: "Espuma de alta precisão, perlage fina, corpo médio e enorme potencial para autólise e guarda.",
        bullets: ["Aromas cítricos, florais e de brioche", "Textura tensa com final longo", "Base ideal para cuvées de prestígio"],
      },
    },
    concepts: [
      { title: "Méthode champenoise", detail: "Segunda fermentação na garrafa, origem da cremosidade e da complexidade." },
      { title: "Autólise", detail: "Leveduras em decomposição geram brioche, pão tostado e profundidade." },
      { title: "Blanc de Blancs / Noirs", detail: "Chardonnay puro para finesse; Pinot para estrutura e fruta." },
      { title: "Perlage e dosage", detail: "A bolha fina e o ajuste final moldam a leitura de luxo." },
    ],
  },
  bordeaux: {
    marker: { left: 24.5, top: 80.0, label: "Bordeaux", note: "Bordeaux · Graves" },
    zoom: { position: "24% 80%", scale: 1.52 },
    terroir: {
      climate: {
        icon: "🌬️",
        title: "Clima",
        summary: "Marítimo temperado, com umidade e moderação térmica. O oceano suaviza extremos e favorece equilíbrio.",
        bullets: ["Influência atlântica e rios regulando temperatura", "Safras mais seguras em termos de maturação", "Humidade pede viticultura cuidadosa"],
      },
      soil: {
        icon: "🪵",
        title: "Solo",
        summary: "Cascalho no Médoc, argila e calcário na margem direita. O solo define a conversa entre Cabernet e Merlot.",
        bullets: ["Graves drenantes favorecem Cabernet Sauvignon", "Argilo-calcário privilegia Merlot e precisão", "Cada banco fala um dialeto distinto"],
      },
      relief: {
        icon: "🧭",
        title: "Relevo",
        summary: "Colinas suaves e excelente drenagem próxima aos rios. A orientação influencia força, frescor e maturação.",
        bullets: ["Declives leves com exposição controlada", "Proximidade de rios cria microclimas", "Cascalho aquece e acelera maturação"],
      },
      style: {
        icon: "🍷",
        title: "Estilo resultante",
        summary: "Tintos de estrutura, tanino firme e potencial de guarda, com assinatura clássica de château.",
        bullets: ["Cassis, cedro, tabaco e grafite", "Corpo médio-alto e textura de guarda", "Prestígio e longevidade como argumento"],
      },
    },
    concepts: [
      { title: "Margem esquerda", detail: "Cabernet Sauvignon e cascalho: estrutura, cassis e longevidade." },
      { title: "Margem direita", detail: "Merlot em argila e calcário: textura mais ampla e sedutora." },
      { title: "Corte bordalês", detail: "Blend como ferramenta de equilíbrio entre potência e finesse." },
      { title: "Château", detail: "Origem do conceito de propriedade e identidade de vinhedo." },
    ],
  },
  bourgogne: {
    marker: { left: 68.0, top: 60.5, label: "Bourgogne", note: "Dijon · Beaune" },
    zoom: { position: "68% 60%", scale: 1.54 },
    terroir: {
      climate: {
        icon: "🌥️",
        title: "Clima",
        summary: "Continental fresco, com grande variação de safra. Exige precisão e leitura fina de maturação.",
        bullets: ["Verões moderados e risco de geada", "Ano a ano muda o perfil com força", "Acidez e pureza aromática são centrais"],
      },
      soil: {
        icon: "🪨",
        title: "Solo",
        summary: "Limestone, marl e argila em microparcelas. O solo fala baixo, mas com clareza cirúrgica.",
        bullets: ["Subsolo calcário para tensão e mineralidade", "Argila adiciona volume e textura", "Climat é a unidade mínima de identidade"],
      },
      relief: {
        icon: "📐",
        title: "Relevo",
        summary: "Encostas da Côte d'Or e exposição leste/sudeste. A posição na colina muda a leitura do vinho.",
        bullets: ["Altura e drenagem alteram maturação", "Village e Premier Cru respondem à parcela", "East-facing slopes priorizam elegância"],
      },
      style: {
        icon: "✨",
        title: "Estilo resultante",
        summary: "Pinot Noir transparente, Chardonnay tenso e textural, com foco em nuance e precisão.",
        bullets: ["Corpo leve a médio e muita definição", "Aromas finos de fruta vermelha e flores", "Potencial de guarda vem da estrutura silenciosa"],
      },
    },
    concepts: [
      { title: "Climat", detail: "A parcela específica é a verdadeira unidade de valor na Borgonha." },
      { title: "Village / 1er Cru / Grand Cru", detail: "Hierarquia de origem que organiza o preço e a leitura de prestígio." },
      { title: "Pinot Noir", detail: "Expressa solo e clima com transparência rara." },
      { title: "Chardonnay", detail: "Pode ser sóbria, mineral e extremamente longa em Côte de Beaune." },
    ],
  },
  rhone: {
    marker: { left: 76.5, top: 73.0, label: "Rhône", note: "Lyon · Vienne" },
    zoom: { position: "77% 73%", scale: 1.5 },
    terroir: {
      climate: {
        icon: "🌞",
        title: "Clima",
        summary: "Norte mais continental; sul mediterrâneo com calor e ar seco. O Mistral limpa a vinha e concentra fruta.",
        bullets: ["Sul ensolarado com maturação generosa", "Norte mais frio e vertical", "Mistral reduz pressão de doença"],
      },
      soil: {
        icon: "🧱",
        title: "Solo",
        summary: "Granito no norte, galets roulés e argila no sul. O contraste molda estilos muito diferentes dentro da mesma região.",
        bullets: ["Granito dá tensão e nervo à Syrah", "Galets absorvem e devolvem calor", "Argila e calcário trazem peso ao sul"],
      },
      relief: {
        icon: "⛰️",
        title: "Relevo",
        summary: "Vale estreito e corredor do rio com encostas íngremes no norte e platôs no sul.",
        bullets: ["Norte em encostas verticais e exposição crítica", "Sul mais amplo e mediterrâneo", "Topografia separa elegância de potência"],
      },
      style: {
        icon: "🍇",
        title: "Estilo resultante",
        summary: "Syrah de perfil fino no norte; GSM amplo e sedutor no sul, com especiarias e fruta madura.",
        bullets: ["Syrah = violeta, pimenta e profundidade", "GSM = volume, ervas e fruta quente", "Excelente para discurso de gastronomia"],
      },
    },
    concepts: [
      { title: "Norte vs Sul", detail: "Duas geografias, dois estilos e duas estratégias de venda distintas." },
      { title: "Syrah / GSM", detail: "Syrah vertical e pimentada; GSM mais generoso e mediterrâneo." },
      { title: "Mistral", detail: "Vento que seca, protege e reforça a saúde da vinha." },
      { title: "Galets roulés", detail: "Pedras roladas que acumulam calor e ampliam maturação." },
    ],
  },
  loire: {
    marker: { left: 31.0, top: 53.5, label: "Loire", note: "Nantes · Tours" },
    zoom: { position: "31% 54%", scale: 1.48 },
    terroir: {
      climate: {
        icon: "🌊",
        title: "Clima",
        summary: "Corredor longo, atlântico no oeste e mais continental no interior. A frescura é a espinha dorsal.",
        bullets: ["Oscilação de clima ao longo do vale", "Sauvignon preserva vibração e nitidez", "Chenin ganha amplitude sem perder acidez"],
      },
      soil: {
        icon: "🪨",
        title: "Solo",
        summary: "Tuffeau, silex, argila e xisto. Uma região de diversidade brutal, com perfis muito diferentes entre subzonas.",
        bullets: ["Silex para tensão e nota defumada", "Tuffeau sustenta Chenin em longevidade", "Argila e xisto mudam textura e volume"],
      },
      relief: {
        icon: "🏞️",
        title: "Relevo",
        summary: "Margens e colinas do Loire criam microclimas e exposições muito variadas ao longo do rio.",
        bullets: ["Altitude suave e brisas constantes", "Exposição orienta frescor versus maturação", "Parcela e rio andam juntos"],
      },
      style: {
        icon: "💧",
        title: "Estilo resultante",
        summary: "Brancos cortantes, elegantes e gastronômicos; espumantes vibrantes; tintos finos de Cabernet Franc.",
        bullets: ["Alta acidez e perfil muito fresco", "Aromas de fruta branca, ervas e pedra molhada", "Versatilidade excelente para venda por ocasião"],
      },
    },
    concepts: [
      { title: "Sauvignon de origem", detail: "Sancerre e Pouilly lembram que a casta nasceu aqui." },
      { title: "Chenin Blanc", detail: "Pode ser seco, doce ou espumante sem perder identidade." },
      { title: "Cabernet Franc", detail: "Tinto mais floral, fresco e fino do que o cliente costuma esperar." },
      { title: "Crémant de Loire", detail: "Método tradicional com excelente relação valor x prestígio." },
    ],
  },
  languedoc: {
    marker: { left: 82.0, top: 86.5, label: "Languedoc", note: "Montpellier · Nîmes" },
    zoom: { position: "82% 87%", scale: 1.52 },
    terroir: {
      climate: {
        icon: "☀️",
        title: "Clima",
        summary: "Mediterrâneo, quente e seco, com ótima confiabilidade de maturação e alto volume de fruta.",
        bullets: ["Muita luz e poucos riscos de chuva", "Ripeness alta e consistência comercial", "Ideal para estilos diretos e modernos"],
      },
      soil: {
        icon: "🌿",
        title: "Solo",
        summary: "Limestone, xisto, argila e aluvião. Há espaço para blends mediterrâneos e castas internacionais.",
        bullets: ["Limestone preserva frescor", "Xisto e argila acrescentam estrutura", "Variedade de solo favorece portfólio amplo"],
      },
      relief: {
        icon: "⛰️",
        title: "Relevo",
        summary: "Faixas costeiras e maciços baixos permitem vinhas de planalto e parcelas de altitude para refrescar o estilo.",
        bullets: ["Pockets de altitude para manter acidez", "Vinhas mais baixas com fruta madura", "Paisagem ampla e produtiva"],
      },
      style: {
        icon: "🌞",
        title: "Estilo resultante",
        summary: "Vinhos acessíveis, maduros e versáteis, com foco em relação custo-benefício e on-trade.",
        bullets: ["Fruta generosa e consumo fácil", "Menor formalidade, maior amplitude comercial", "Excelente porta de entrada para França"],
      },
    },
    concepts: [
      { title: "Clima mediterrâneo", detail: "Maturação segura e fruta ampla, com apelo imediato." },
      { title: "Value for money", detail: "A resposta francesa quando o cliente busca preço competitivo." },
      { title: "Blends modernos", detail: "Versões mais atuais convivem com estilos bulk e volume." },
      { title: "On-trade", detail: "Ótimo para carta, copo e venda por contexto gastronômico." },
    ],
  },
};

const ASSISTANT_PROMPTS = [
  {
    label: "Qual rótulo para impressionar um cliente exigente?",
    prompt: "Qual rótulo para impressionar um cliente exigente?",
  },
  {
    label: "Melhor custo-benefício do portfólio francês?",
    prompt: "Melhor custo-benefício do portfólio francês?",
  },
  {
    label: "Como vender Bordeaux para quem só bebe Malbec?",
    prompt: "Como vender Bordeaux para um cliente que só bebe Malbec?",
  },
  {
    label: "Qual vinho francês para um jantar de negócios sofisticado?",
    prompt: "Qual vinho francês para um jantar de negócios sofisticado?",
  },
  {
    label: "Diferença entre Borgonha e Bordeaux em vendas",
    prompt: "Diferença entre Borgonha e Bordeaux em linguagem de vendas",
  },
  {
    label: "Como argumentar preço alto de um grand cru?",
    prompt: "Como argumentar preço alto de um grand cru?",
  },
];

function buildAssistantReply(question: string) {
  const q = question.toLowerCase();
  if (q.includes("malbec") || q.includes("bordeaux")) {
    return "Venda Bordeaux como estrutura, origem e prestígio. Fale de Château, margem esquerda/direita e do potencial de guarda. Se o cliente gosta de Malbec, traduza para intensidade, mas mostre mais profundidade e elegância no estilo francês.";
  }
  if (q.includes("custo") || q.includes("benefício")) {
    return "Leve a conversa para equilíbrio entre imagem e valor percebido. Mostre um rótulo com assinatura francesa clara, boa história e entrada segura de preço. A venda fica mais fácil quando o cliente sente que está subindo de nível sem exagero.";
  }
  if (q.includes("jantar") || q.includes("negócios")) {
    return "Para jantar de negócios, prefira um francês versátil e elegante. Champagne, Bordeaux mais clássico ou um branco borgonhês funcionam bem quando a proposta é sofisticação sem risco. Explique que o rótulo acompanha a ocasião e reforça presença à mesa.";
  }
  if (q.includes("borgonha") || q.includes("bordeaux")) {
    return "Borgonha vende identidade de vinhedo e delicadeza. Bordeaux vende estrutura, tradição e amplitude. Use Borgonha para clientes que buscam finesse e exclusividade; use Bordeaux para quem quer grandeza, história e impacto imediato.";
  }
  if (q.includes("grand cru")) {
    return "Argumente Grand Cru como escassez + origem + precisão. O preço alto vem de terroir específico, produção mais restrita e leitura de mercado. Fale com confiança, sem defensiva, como uma escolha de prestígio com fundamento.";
  }
  return "Comece pelo perfil do cliente, depois conecte região, estilo e ocasião. Faça a ponte entre desejo e segurança de compra. Em vinhos franceses, a melhor venda quase sempre é a que explica origem com clareza.";
}

function SalesAssistant({
  variant = "panel",
  regionName,
}: {
  variant?: "panel" | "page" | "compact";
  regionName?: string;
}) {
  const [q, setQ] = useState("");
  const [ans, setAns] = useState("");
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  const ask = useCallback((question: string, idx: number | null = null) => {
    const value = question.trim();
    if (!value) return;
    setLoading(true);
    setAns("");
    setActive(idx);
    window.setTimeout(() => {
      setAns(buildAssistantReply(value));
      setLoading(false);
    }, 220);
  }, []);

  const title = "Assistente de Vendas";
  const subtitle =
    variant === "page"
      ? "Faça perguntas sobre qualquer rótulo do portfólio francês da Vila Porto Vinhos."
      : "Sugestões rápidas para vender melhor.";

  return (
    <section className={`assistant-shell assistant-shell--${variant}`} aria-label={title}>
      <div className={`assistant-hero${variant === "compact" ? " assistant-hero--compact" : ""}`}>
        <div className="eyebrow assistant-eyebrow">
          <span className="eyebrow__dot" />
          {title}
        </div>
        <h2 className={`assistant-hero__title${variant !== "page" ? " assistant-hero__title--small" : ""}`}>
          {variant === "page" ? "Como posso ajudar?" : title}
        </h2>
        <p className="assistant-hero__subtitle">{subtitle}</p>
      </div>

      <div className={`assistant-grid${variant === "page" ? " assistant-grid--page" : variant === "compact" ? " assistant-grid--compact" : " assistant-grid--panel"}`}>
        {ASSISTANT_PROMPTS.map((item, i) => (
          <button
            key={item.label}
            className={`assistant-chip${active === i ? " is-active" : ""}`}
            onClick={() => {
              setQ(item.prompt);
              ask(item.prompt, i);
            }}
          >
            <span className="assistant-chip__label">{item.label}</span>
          </button>
        ))}
      </div>

      <div className={`assistant-compose${variant === "page" ? " assistant-compose--page" : ""}`}>
        <input
          className="assistant-input"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") ask(q);
          }}
          placeholder="Digite sua pergunta..."
        />
        <button className="premium-button premium-button--dark assistant-submit" onClick={() => ask(q)} disabled={loading}>
          Perguntar
        </button>
      </div>

      {ans && <div className={`assistant-answer${variant === "page" ? " assistant-answer--page" : " assistant-answer--compact"}`}>{ans}</div>}
      {variant !== "page" && regionName && !ans && (
        <p className="assistant-footnote">Sugestões ajustadas para {regionName}.</p>
      )}
    </section>
  );
}

function LogoLockup({
  src,
  height,
}: {
  src: string;
  height: number;
}) {
  return (
    <div className="logo-lockup">
      <img className="logo-lockup__mark" src={src} alt="" aria-hidden="true" onError={imageFallback} style={{ height, width: "auto", maxHeight: height, objectFit: "contain" }} />
    </div>
  );
}

function RegionStudyBlocks({ region }: { region: RegionView }) {
  const study = REGION_STUDY[region.id];
  const blocks: Array<{ key: string; card: TerroirCard }> = [
    { key: "climate", card: study.terroir.climate },
    { key: "soil", card: study.terroir.soil },
    { key: "relief", card: study.terroir.relief },
    { key: "style", card: study.terroir.style },
  ];

  return (
    <div className="region-study">
      <div className="surface-card surface-card--terroir">
        <div className="surface-card__label">Terroir</div>
        <div className="terroir-grid">
          {blocks.map(({ key, card }) => (
            <article key={key} className="terroir-card" style={regionVars(PAL[region.id])}>
              <div className="terroir-card__icon">{card.icon}</div>
              <div className="terroir-card__copy">
                <h3 className="terroir-card__title">{card.title}</h3>
                <p className="terroir-card__summary">{card.summary}</p>
                <ul className="terroir-card__list">
                  {card.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>

      <section className="surface-card surface-card--concepts">
        <div className="surface-card__label">Conceitos-chave</div>
        <div className="concept-grid">
          {study.concepts.map((concept) => (
            <article key={concept.title} className="concept-card" style={regionVars(PAL[region.id])}>
              <div className="concept-card__title">{concept.title}</div>
              <p className="concept-card__detail">{concept.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="surface-card">
        <div className="surface-card__label">Produtor(es) no portfólio</div>
        <div className="surface-card__title">{region.producer}</div>
        <p className="surface-card__body">{region.producerNote}</p>
      </section>
    </div>
  );
}

function Nav({
  page,
  setPage,
  setRegionId,
}: {
  page: string;
  setPage: (page: string) => void;
  setRegionId: (id: string | null) => void;
}) {
  const go = (p: string) => {
    setPage(p);
    if (p !== "region") setRegionId(null);
  };

  return (
    <>
      <header className="topbar">
        <div className="topbar__inner">
          <LogoLockup src="/logo-vpv.png" height={50} />
          <nav className="topbar__nav" aria-label="Primary">
            {[
              ["cover", "Início"],
              ["why", "Por que a França?"],
              ["map", "Regiões"],
              ["assistant", "Assistente de vendas"],
            ].map(([id, label]) => (
              <button key={id} className={`nav-pill${page === id ? " is-active" : ""}`} onClick={() => go(id)}>
                {label}
              </button>
            ))} 
          </nav>
          <div className="topbar__right">
            <button className="menu-mobile" type="button" aria-label="Abrir menu">
              <span />
              <span />
              <span />
            </button>
            <LogoLockup src="/logo-sommeliAna.png" height={38} />
          </div>
        </div>
      </header>
      <div className="topbar-spacer" />
    </>
  );
}

function Cover({ setPage, openRegion }: { setPage: (page: string) => void; openRegion: (id: string) => void; }) {
  const featureRegions = REGIONS.map((region) => ({
    id: region.id,
    emoji: region.emoji,
    title:
      region.id === "bourgogne"
        ? "Borgonha"
        : region.id === "rhone"
          ? "Vale do Rhône"
          : region.id === "loire"
            ? "Vale do Loire"
            : region.name,
    note: region.tag,
    action: "Abrir região",
  })) as Array<{
    id: keyof typeof PAL;
    emoji: string;
    title: string;
    note: string;
    action: string;
  }>;

  return (
    <main className="page-shell">
      <section className="hero">
        <div className="hero__content">
          <div className="eyebrow">
            <span className="eyebrow__dot" />
            Treinamento de portfólio
          </div>
          <h1 className="hero__title">
            <span className="hero__title-line">Vinhos</span>
            <span className="hero__accent">
              <span className="hero__accent-blue">Fran</span>
              <span className="hero__accent-red">ceses</span>
            </span>
          </h1>
          <p className="hero__copy">
            Uma biblioteca editorial de origem, terroir e estilo para vender vinhos franceses com repertório e precisão.
          </p>
          <div className="hero__stats">
            {[
              ["Origem", "AOC, parcela e identidade"],
              ["Terroir", "Clima, solo, relevo e mão humana"],
              ["Venda", "Argumentos prontos para a conversa"],
            ].map(([value, label]) => (
              <div key={label} className="stat-card">
                <div className="stat-card__value">{value}</div>
                <div className="stat-card__label">{label}</div>
              </div>
            ))}
          </div>
          <div className="hero__actions">
            <button className="premium-button premium-button--dark" onClick={() => setPage("why")}>
              Iniciar treinamento
            </button>
            <button className="premium-button premium-button--light" onClick={() => setPage("map")}>
              Ver regiões
            </button>
          </div>
        </div>

        <aside className="hero__panel">
          <div className="hero-atlas">
            {featureRegions.map((region) => {
              const pal = PAL[region.id];
              return (
                <button
                  key={region.id}
                  className="atlas-card"
                  style={regionVars(pal)}
                  onClick={() => openRegion(region.id)}
                >
                  <span className="atlas-card__emoji">{region.emoji}</span>
                  <span className="atlas-card__title">{region.title}</span>
                  <span className="atlas-card__note">{region.note}</span>
                  <span className="atlas-card__count">{region.action}</span>
                </button>
              );
            })}
          </div>
        </aside>
      </section>
    </main>
  );
}

function Why({ setPage }: { setPage: (page: string) => void }) {
  const cards = [
    {
      icon: "🏛",
      t: "AOC e controle de origem",
      d: "A appellation delimita território, castas autorizadas, rendimento por hectare e regras de vinificação. A qualidade não é só geografia: é disciplina formalizada.",
    },
    {
      icon: "🌱",
      t: "Terroir em camadas",
      d: "Clima, solo, exposição, altitude e fator humano se combinam para moldar frescor, textura e potencial de guarda. O terroir é a assinatura da origem.",
    },
    {
      icon: "🍇",
      t: "Uvas de origem",
      d: "Na França, o foco está na identidade da região antes da variedade. Bordeaux fala em corte; Borgonha fala em parcela; Loire fala em acidez e precisão.",
    },
    {
      icon: "📜",
      t: "Classificações e precisão histórica",
      d: "Premier Cru, Grand Cru, crus classés e classificações históricas transformaram observação empírica em linguagem comercial de alto valor.",
    },
  ];

  return (
    <main className="page-shell page-shell--narrow page-shell--tight">
      <section className="why-layout">
        <div className="why-copy">
          <div className="eyebrow">
            <span className="eyebrow__dot" />
            Fundamentos
          </div>
          <h2 className="section-title why-title">Por que a França?</h2>
          <p className="section-lead">
            A França estruturou a linguagem moderna do vinho: origem controlada, terroir legível, classificações históricas e castas pensadas para a expressão do lugar.
          </p>
          <button className="premium-button premium-button--dark" onClick={() => setPage("map")}>
            Ver regiões e rótulos
          </button>
        </div>

        <div className="why-grid">
          {cards.map((card) => (
            <article className="info-card" key={card.t}>
              <div className="info-card__icon">{card.icon}</div>
              <h3 className="info-card__title">{card.t}</h3>
              <p className="info-card__body">{card.d}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function RegionMap({ openRegion }: { openRegion: (id: string) => void }) {
  return (
    <main className="page-shell page-shell--narrow">
      <section className="section-stack">
        <div className="section-head">
          <div className="eyebrow">
            <span className="eyebrow__dot" />
            Portfólio completo
          </div>
          <h2 className="section-title">Selecione uma região</h2>
        </div>
        <div className="region-grid">
          {REGIONS.map((r) => {
            const pal = PAL[r.id];
            return (
              <button
                key={r.id}
                className="region-card"
                style={{ ["--region-grad" as string]: pal.grad, ["--region-soft" as string]: pal.c, ["--region-text" as string]: pal.text, ["--region-accent" as string]: pal.accent }}
                onClick={() => openRegion(r.id)}
              >
                <div className="region-card__icon" style={{ background: pal.grad }}>
                  <span>{r.emoji}</span>
                </div>
                <div className="region-card__body">
                  <div className="region-card__title">{r.name}</div>
                  <div className="region-card__tag">{r.tag}</div>
                </div>
                <div className="region-card__count">{getVinhosPorRegiao(r.wineRegion).length} rótulos</div>
                <div className="region-card__meta">
                  <span className="region-card__arrow">›</span>
                </div>
              </button>
            );
          })}
        </div>
        <div className="region-map-container">
          <img 
            src="/france-map.png" 
            alt="Mapa das regiões vinícolas da França" 
            className="region-map-image"
            onError={imageFallback}
          />
        </div>
      </section>
    </main>
  );
}

function RegionDetail({ region, setPage }: { region: RegionView; setPage: (page: string) => void; }) {
  const [tab, setTab] = useState("products");
  const [sel, setSel] = useState<WineProductWithRegion | null>(null);
  const pal = PAL[region.id];
  const visibleProducts = getVinhosPorRegiao(region.wineRegion);

  return (
    <main className="region-detail">
      <section className="detail-hero" style={{ background: pal.grad }}>
        <div className="detail-hero__overlay" />
        <div className="detail-hero__inner">
          <button className="back-button" onClick={() => setPage("map")}>
            ← Todas as regiões
          </button>
          <div className="detail-hero__row">
            <div className="detail-hero__emoji">{region.emoji}</div>
            <div className="detail-hero__copy">
              <div className="detail-hero__kicker">{region.tag}</div>
              <h2 className="detail-hero__title">{region.name}</h2>
              <p className="detail-hero__text">{region.intro}</p>
            </div>
          </div>
          <div className="quote-card quote-card--soft">
            <div className="quote-card__label">Argumento de venda</div>
            <p className="quote-card__body">"{region.sell}"</p>
          </div>
        </div>
      </section>

      <section className="detail-tabs">
        <div className="detail-tabs__inner">
          {[
            ["products", `Rótulos (${visibleProducts.length})`],
            ["overview", "Terroir e conceitos"],
            ["assistant", "Assistente de Vendas"],
          ].map(([id, label]) => (
            <button
              key={id}
              className={`detail-tab${tab === id ? " is-active" : ""}`}
              onClick={() => {
                setTab(id);
                if (id !== "products") setSel(null);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      <section className="detail-content">
        {tab === "products" && (
          <div className="products-layout">
            <div className="products-layout__list">
              <div className="product-list product-list--image">
                {visibleProducts.map((wine) => (
                  <WineCard
                    key={wine.name}
                    title={wine.name}
                    subtitle={wine.sub}
                    scores={wine.scores}
                    icon={wine.type === "red" ? "🍷" : wine.type === "white" ? "🥂" : "✨"}
                    selected={sel?.name === wine.name}
                    onClick={() => setSel(sel?.name === wine.name ? null : wine)}
                  />
                ))}
              </div>
            </div>

            {sel && (
              <div className="wine-modal" role="dialog" aria-modal="true" onClick={() => setSel(null)}>
                <div className="wine-modal__dialog" onClick={(event) => event.stopPropagation()}>
                  <button
                    type="button"
                    className="wine-modal__close"
                    aria-label="Fechar detalhes do vinho"
                    onClick={() => setSel(null)}
                  >
                    ×
                  </button>
                  <div className="wine-modal__header">
                    <span className="wine-modal__category">{sel.regiao}</span>
                    <h3 className="wine-modal__title">{sel.name}</h3>
                    <div className="wine-modal__tag">{sel.sub}</div>
                  </div>
                  <p className="wine-modal__desc">"{sel.desc}"</p>
                  <div className="wine-modal__facts">
                    {[
                      ["Blend / castas", sel.blend],
                      ["Vinificação e maturação", sel.aging],
                      ["Teor alcoólico", sel.abv],
                    ]
                      .filter(([, v]) => v && v !== "—")
                      .map(([k, v]) => (
                        <div key={k} className="wine-modal__fact">
                          <span className="wine-modal__fact-label">{k}</span>
                          <span className="wine-modal__fact-value">{v}</span>
                        </div>
                      ))}
                  </div>
                  {sel.scores && <div className="wine-modal__scores">★ {sel.scores}</div>}
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "overview" && (
          <RegionStudyBlocks region={region} />
        )}

        {tab === "assistant" && (
          <div className="detail-assistant">
            <SalesAssistant variant="compact" regionName={region.name} />
          </div>
        )}
      </section>

    </main>
  );
}

function AssistantPage() {
  return (
    <main className="page-shell page-shell--narrow assistant-page">
      <SalesAssistant variant="page" />
    </main>
  );
}

export default function App() {
  const [page, setPage] = useState("cover");
  const [regionId, setRegionId] = useState<string | null>(null);
  const region = regionId ? REGIONS.find((r) => r.id === regionId) : null;
  const openRegion = (id: string) => {
    setRegionId(id);
    setPage("region");
  };

  return (
    <div className="app-shell">
      <Nav
        page={page}
        setPage={setPage}
        setRegionId={setRegionId}
      />
      {page === "cover" && <Cover setPage={setPage} openRegion={openRegion} />}
      {page === "why" && <Why setPage={setPage} />}
      {page === "map" && <RegionMap openRegion={openRegion} />}
      {page === "assistant" && <AssistantPage />}
      {page === "region" && region && <RegionDetail region={region} setPage={setPage} />}
    </div>
  );
}
