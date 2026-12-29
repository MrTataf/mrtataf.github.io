const s = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
export const ICO = {
  retour: s('<path d="M15 5l-7 7 7 7"/>'), gauche: s('<path d="M15 4l-8 8 8 8"/>'), droite: s('<path d="M9 4l8 8-8 8"/>'), menu: s('<path d="M5 8h14M5 16h14"/>'), indice: s('<path d="M9 17h6M10 20h4M12 3a6 6 0 0 0-3.5 10.9V15h7v-1.1A6 6 0 0 0 12 3z"/>'),
  retire: s('<circle cx="10" cy="7" r="3"/><path d="M4 19c0-4 2.5-6.500 6-6.500 1.500 0 2.800.4 3.800 1.200M15 17h6"/>'), zero: s('<path d="M4.500 12a7.500 7.500 0 1 0 2.300-5.400M7 3v4h4"/>'), oeil: s('<path d="M2.500 12S6 6 12 6s9.500 6 9.500 6-3.500 6-9.500 6-9.500-6-9.500-6z"/><circle cx="12" cy="12" r="2.600"/>'), fige: s('<path d="M9 6v12M15 6v12"/>'), va: s('<path d="M8 5l11 7-11 7z"/>'), boucle: s('<path d="M12 5l-7 7 7 7M19 5l-7 7 7 7"/>'), fini: s('<path d="M5 12l5 5 9-10"/>'), plus: s('<path d="M12 5v14M5 12h14"/>'),
};
