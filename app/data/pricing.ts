interface PricingPlan {
  label: string;
  name: string;
  price: number;
  period: string;
  tagline: string;
  features: string[];
  cta: string;
}

interface FAQ {
  question: string;
  answer: string;
}

export const pricingPlan: PricingPlan = {
  label: "PLAN ÚNICO",
  name: "Acceso Completo",
  price: 0,
  period: "SIEMPRE",
  tagline: "Sin anuncios, sin pagos ocultos",
  features: [
    "Acceso a todos los juegos clásicos",
    "Participación en leaderboard global",
    "Historial de puntuaciones ilimitado",
    "Desafíos diarios con premios",
    "Competencias entre amigos",
    "Estadísticas personalizadas de juego",
  ],
  cta: "EMPEZAR GRATIS",
};

export const faqs: FAQ[] = [
  {
    question: "¿Es realmente gratis?",
    answer:
      "Sí, Arcade Vault es 100% gratis. No hay suscripciones, anuncios ni pagos ocultos. Juega cuanto quieras sin limitaciones.",
  },
  {
    question: "¿Necesito crear una cuenta?",
    answer:
      "Sí, crear una cuenta es gratis y solo toma un minuto. Tu cuenta te permite guardar puntuaciones y competir en el leaderboard global.",
  },
  {
    question: "¿Puedo jugar sin conexión a internet?",
    answer:
      "Los juegos requieren conexión a internet para guardar puntuaciones y acceder al leaderboard. Sin conexión, podrás jugar pero los puntajes no se guardarán.",
  },
];
