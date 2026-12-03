export type Locale = "pt" | "en";

export interface Experience {
  id: string;
  slug: string;
  number: string;
  category: string;
  title: string;
  description: string;
  duration: string;
  price: string;
  image: string;
  imageAlt: string;

  en: {
    category: string;
    title: string;
    description: string;
    duration: string;
    price: string;
    imageAlt: string;
    overview: string;
    itinerary: string[];
    departure: string;
    languages: string;
    included: string;
    highlights: string[];
    prices: string[];
  };

  overview: string;
  itinerary: string[];
  departure: string;
  languages: string;
  included: string;
  highlights: string[];
  gallery: string[];
  prices: string[];
}

export const experiences: Experience[] = [
  {
    id: "sao-vicente",
    slug: "volta-ilha-sao-vicente",
    number: "01",
    category: "Natureza & montanha",
    title: "Volta à ilha de São Vicente",
    description: "A ilha inteira, do miradouro ao mar.",
    duration: "5–6 horas",
    price: "Preço sob consulta",
    image: "/images/banner.jpg",
    imageAlt: "Vista panorâmica de São Vicente",

    overview:
      "Descubra os lugares mais emblemáticos de São Vicente numa viagem inesquecível. Das montanhas às praias, passando por pequenas comunidades piscatórias e paisagens costeiras, conheça a verdadeira essência da ilha na companhia de um guia local.",

    itinerary: [
      "Mindelo",
      "Monte Verde",
      "Salamansa",
      "Baía das Gatas",
      "Praia Grande",
      "Calhau",
    ],

    departure: "Mindelo",
    languages: "Português e inglês",
    included: "Transporte e acompanhamento de guia local",

    highlights: [
      "Paisagens panorâmicas de São Vicente",
      "Visita às comunidades locais",
      "Praias e zonas costeiras",
      "Conhecimento da cultura cabo-verdiana",
    ],

    prices: [
      "1 pessoa — 70 €",
      "2 pessoas — 50 € / pessoa",
      "3 pessoas — 45 € / pessoa",
      "4 pessoas — 40 € / pessoa",
      "5 a 6 pessoas — 35 € / pessoa",
      "8 a 14 pessoas — 30 € / pessoa",
    ],

    gallery: [
      "/images/1.jpeg",
      "/images/2.jpeg",
      "/images/sao1.jpeg",
      "/images/4.jpeg",
      "/images/3.jpeg",
    ],

    en: {
      category: "Nature & mountains",
      title: "São Vicente Island Tour",
      description: "Discover the entire island, from mountains to sea.",
      duration: "5–6 hours",
      price: "Price on request",
      imageAlt: "Panoramic view of São Vicente",
      overview:
        "Discover the most iconic places in São Vicente on an unforgettable journey. Explore mountains, beaches, fishing communities and beautiful coastal landscapes with a local guide.",
      itinerary: [
        "Mindelo",
        "Monte Verde",
        "Salamansa",
        "Baía das Gatas",
        "Praia Grande",
        "Calhau",
      ],
      departure: "Mindelo",
      languages: "Portuguese and English",
      included: "Transportation and local guide",
      highlights: [
        "Panoramic views of São Vicente",
        "Local communities",
        "Beaches and coastal landscapes",
        "Cape Verdean culture",
      ],
      prices: [
        "1 person — €70",
        "2 people — €50 / person",
        "3 people — €45 / person",
        "4 people — €40 / person",
        "5 to 6 people — €35 / person",
        "8 to 14 people — €30 / person",
      ],
    },
  },

  {
    id: "snorkeling",
    slug: "snorkeling-tartarugas",
    number: "02",
    category: "Mar & vida marinha",
    title: "Snorkeling com tartarugas",
    description: "Nade lado a lado com tartarugas marinhas.",
    duration: "45 minutos",
    price: "Preço sob consulta",
    image: "/images/experiences/1.jpg",
    imageAlt: "Tartaruga marinha nas águas de São Vicente",

    overview:
      "Viva uma experiência especial nas águas cristalinas de São Vicente. Explore o mundo marinho e tenha a oportunidade de observar tartarugas marinhas no seu habitat natural, sempre com acompanhamento e respeito pela vida marinha.",

    itinerary: [
      "Encontro na Praia de São Pedro",
      "Preparação para a atividade",
      "Orientações de segurança",
      "Experiência de snorkeling",
      "Observação da vida marinha",
    ],

    departure: "Praia de São Pedro",
    languages: "Português e inglês",
    included: "Acompanhamento durante a atividade",

    highlights: [
      "Águas cristalinas",
      "Observação de tartarugas marinhas",
      "Experiência no oceano",
      "Contacto com a natureza",
    ],

    prices: [
      "1 pessoa — 60 €",
      "3 pessoas — 40 € / pessoa",
      "4 pessoas — 35 € / pessoa",
      "5, 6 ou 8 pessoas — 30 € / pessoa",
    ],

    gallery: ["/images/tart1.jpg", "/images/13.jpeg", "/images/14.jpg", "/images/12.jpeg"],

    en: {
      category: "Sea & marine life",
      title: "Snorkeling with turtles",
      description: "Swim alongside sea turtles.",
      duration: "45 minutes",
      price: "Price on request",
      imageAlt: "Sea turtle in São Vicente waters",
      overview:
        "Enjoy a special experience in the crystal-clear waters of São Vicente. Explore marine life and have the opportunity to observe sea turtles in their natural habitat, with guidance and respect for marine wildlife.",
      itinerary: [
        "Meeting at São Pedro Beach",
        "Activity preparation",
        "Safety instructions",
        "Snorkeling experience",
        "Marine life observation",
      ],
      departure: "São Pedro Beach",
      languages: "Portuguese and English",
      included: "Activity guidance",
      highlights: [
        "Crystal-clear waters",
        "Sea turtle observation",
        "Ocean experience",
        "Connection with nature",
      ],
      prices: [
        "1 person — €60",
        "3 people — €40 / person",
        "4 people — €35 / person",
        "5, 6 or 8 people — €30 / person",
      ],
    },
  },

  {
    id: "santo-antao",
    slug: "tour-santo-antao",
    number: "03",
    category: "Excursão entre ilhas",
    title: "Tour de Santo Antão",
    description: "A ilha verde de Cabo Verde num só dia.",
    duration: "1 dia",
    price: "Preço sob consulta",
    image: "/images/11.jpeg",
    imageAlt: "Montanhas verdes de Santo Antão",

    overview:
      "Atravesse o canal até Porto Novo e descubra uma das ilhas mais impressionantes de Cabo Verde. Explore crateras vulcânicas, estradas esculpidas nas montanhas, aldeias tradicionais e vales verdes. Uma experiência completa pela natureza e cultura de Santo Antão.",

    itinerary: [
      "Porto Novo",
      "Cova",
      "Delgadinho",
      "Povoação",
      "Ponta do Sol",
      "Fontainhas",
      "Ribeira da Torre (Xoxó)",
      "Vale do Paul",
    ],

    departure: "Porto do Mindelo",
    languages: "Português e inglês",
    included: "Ferry, almoço e tour, conforme o pacote selecionado",

    highlights: [
      "Cratera vulcânica de Cova",
      "Miradouros e estradas panorâmicas",
      "Aldeia de Fontainhas",
      "Vale verde de Paul",
      "Cultura e gastronomia local",
    ],

    prices: [
      "1 a 4 pessoas — 120 € / pessoa",
      "A partir de 5 pessoas — 80 € / pessoa",
    ],

    gallery: [
      "/images/sinta1.jpg",
      "/images/8.jpeg",
      "/images/cova.jpeg",
      "/images/5.jpeg",
      "/images/vale.jpg",
    ],

    en: {
      category: "Island excursion",
      title: "Santo Antão Tour",
      description: "Discover Cape Verde's green island in one day.",
      duration: "1 day",
      price: "Price on request",
      imageAlt: "Green mountains of Santo Antão",
      overview:
        "Cross the channel to Porto Novo and discover one of Cape Verde's most spectacular islands. Explore volcanic craters, mountain roads, traditional villages and green valleys.",
      itinerary: [
        "Porto Novo",
        "Cova",
        "Delgadinho",
        "Povoação",
        "Ponta do Sol",
        "Fontainhas",
        "Ribeira da Torre (Xoxó)",
        "Vale do Paul",
      ],
      departure: "Mindelo Port",
      languages: "Portuguese and English",
      included: "Ferry, lunch and tour, according to the selected package",
      highlights: [
        "Cova volcanic crater",
        "Panoramic viewpoints",
        "Fontainhas village",
        "Green Paul Valley",
        "Local culture and food",
      ],
      prices: [
        "1 to 4 people — €120 / person",
        "5 or more people — €80 / person",
      ],
    },
  },

  {
    id: "transfer",
    slug: "transfer-aeroporto",
    number: "04",
    category: "Transfer privado",
    title: "Transfer do Aeroporto Cesária Évora",
    description: "Chegue tranquilo, nós esperamos por si.",
    duration: "Dia e noite",
    price: "20 € · Só ida",
    image: "/images/cesaria.jpg",
    imageAlt: "Veículo de transporte turístico",

    overview:
      "Comece ou termine a sua viagem com tranquilidade. Garantimos transporte privado entre o Aeroporto Internacional Cesária Évora e o seu alojamento ou destino em São Vicente, com serviço disponível durante o dia e a noite.",

    itinerary: [
      "Receção no aeroporto",
      "Apoio com a bagagem",
      "Confirmação do destino",
      "Transporte até ao alojamento",
    ],

    departure: "Aeroporto Cesária Évora",
    languages: "Português e inglês",
    included: "Transporte privado, só ida",

    highlights: [
      "Serviço diurno e noturno",
      "Transporte privado",
      "Receção no aeroporto",
      "Conforto e pontualidade",
    ],

    prices: ["20 € — Só ida", "Regresso — Sob consulta"],

    gallery: ["/images/cesaria.jpg", ],

    en: {
      category: "Private transfer",
      title: "Cesária Évora Airport Transfer",
      description: "Arrive relaxed. We'll be waiting for you.",
      duration: "Day and night",
      price: "€20 · One way",
      imageAlt: "Tourist transport vehicle",
      overview:
        "Start or finish your trip with peace of mind. We provide private transport between Cesária Évora International Airport and your accommodation or destination in São Vicente, day and night.",
      itinerary: [
        "Airport reception",
        "Luggage assistance",
        "Destination confirmation",
        "Transfer to your accommodation",
      ],
      departure: "Cesária Évora Airport",
      languages: "Portuguese and English",
      included: "Private one-way transportation",
      highlights: [
        "Day and night service",
        "Private transportation",
        "Airport reception",
        "Comfort and punctuality",
      ],
      prices: ["€20 — One way", "Return trip — On request"],
    },
  },
];
