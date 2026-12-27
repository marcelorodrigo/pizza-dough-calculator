export const calculatorRoutes = [
  {
    path: '/',
    label: 'Recipe',
    navTitle: 'Recipe calculator',
    navDetail: 'Build your dough',
    number: '01',
    title: 'Tipo 00 — Pizza Dough Calculator',
    description: 'Plan pizza dough by ball count, weight, hydration, fermentation and flour mix. A baker-focused calculator that works offline on your device.'
  },
  {
    path: '/tools/flour-strength',
    label: 'Flour strength',
    navTitle: 'Flour strength',
    navDetail: 'Blend by W value',
    number: '02',
    title: 'Flour Strength Calculator — W Value Blend Tool | Tipo 00',
    description: 'Blend flours to hit a target W value or calculate the strength of an existing flour mix. Practical flour strength calculator for pizza makers.'
  },
  {
    path: '/tools/tin-mass',
    label: 'Tin mass',
    navTitle: 'Tin dough mass',
    navDetail: 'Size your pan',
    number: '03',
    title: 'Pizza Tin & Sheet Pan Dough Mass Calculator | Tipo 00',
    description: 'Calculate the right dough mass for a round pizza tin or rectangular sheet pan from its inside dimensions and your preferred dough thickness.'
  },
  {
    path: '/tools/water-temperature',
    label: 'Water temp',
    navTitle: 'Water temperature',
    navDetail: 'Dial in your mix',
    number: '04',
    title: 'Pizza Dough Water Temperature Calculator | Tipo 00',
    description: 'Find the water temperature needed to hit your target final dough temperature, accounting for your room temperature, flour and mixer friction.'
  }
] as const
