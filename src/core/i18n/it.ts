/**
 * All user-facing UI strings (Italian). Code never hard-codes UI text: import
 * `it` (or `t`) and read the key. Theory content lives in content/theory/*.md.
 *
 * Owners extend this object (A3 for shell/UI keys, sims via orchestrator change
 * request) — keep keys in English, values in Italian.
 */
export const it = {
  app: {
    name: 'KERS Lab',
    tagline: 'Dall’induzione di Faraday all’MGU-K',
    documentTitle: 'KERS Lab — Dall’induzione di Faraday all’MGU-K',
    skipToContent: 'Vai al contenuto',
    loading: 'Caricamento…',
    offlineNote: 'Funziona anche senza connessione.',
    comingSoon: 'In arrivo',
  },
  nav: {
    label: 'Navigazione principale',
    theory: 'Teoria',
    simulators: 'Simulatori',
    theoryList: 'Sezioni di teoria',
    simList: 'Elenco dei simulatori',
  },
  theme: {
    toggle: 'Cambia tema',
    dark: 'Tema scuro',
    light: 'Tema chiaro',
    switchToLight: 'Passa al tema chiaro',
    switchToDark: 'Passa al tema scuro',
  },
  render: {
    quality: 'Qualità grafica',
    qualityHint:
      'Alta: luci, ombre ed effetti completi (GPU dedicata). Bilanciata: effetti ridotti. Base: grafica essenziale, per computer lenti.',
    qualityAlta: 'Alta',
    qualityBilanciata: 'Bilanciata',
    qualityBase: 'Base',
    reloadHint:
      'La geometria 3D di questo simulatore si adegua al nuovo livello solo ricaricandolo (i comandi tornano ai valori iniziali).',
    reloadButton: 'Ricarica il simulatore',
    resetView: 'Ripristina vista',
    resetViewHint:
      'Riporta la telecamera alla vista iniziale (trascina per ruotare, rotella per zoom)',
  },
  controls: {
    reset: 'Reimposta',
    pause: 'Pausa',
    play: 'Avvia',
    resume: 'Riprendi',
    step: 'Avanza di un passo',
    stepShort: 'Passo',
    showFormulas: 'Mostra formule',
    hideFormulas: 'Nascondi formule',
    value: 'Valore',
    toolbar: 'Comandi della simulazione',
    invalidNumber: 'Valore non valido: inserisci un numero tra',
    clampedNumber: 'Valore fuori intervallo: impostato a {valore} (consentito tra {min} e {max}).',
    and: 'e',
    on: 'Attivo',
    off: 'Disattivo',
  },
  home: {
    intro:
      'Un laboratorio interattivo e didattico sull’induzione elettromagnetica: dalla legge di Faraday-Neumann-Lenz all’MGU-K, la macchina elettrica che in Formula 1 recupera energia in frenata e la restituisce in accelerazione.',
    startTheory: 'Inizia dalla teoria',
    openSims: 'Apri i simulatori',
    simsId: 'simulatori',
    simsTitle: 'Simulatori',
    simsIntro: 'Scena 3D, parametri e grafici in tempo reale.',
  },
  theory: {
    indexTitle: 'Teoria',
    indexIntro: 'Sezioni sintetiche: dalla legge di Faraday all’MGU-K, un passo alla volta.',
    toc: 'Indice',
    previous: 'Precedente',
    next: 'Successiva',
    levelBase: 'base',
    levelAdvanced: 'approfondimento',
    goToSim: 'Apri il simulatore',
    empty: 'I contenuti teorici sono in preparazione.',
    notFound: 'Sezione di teoria non trovata.',
    mathErrors: 'Alcune formule non sono state interpretate correttamente.',
    goal: 'Obiettivo',
    pager: 'Navigazione tra le sezioni',
    sectionOf: 'Sezione',
    /** Fixed section headings of every theory file (§4.4), in order. */
    headings: [
      'In breve',
      'Formule',
      'Spiegazione',
      'Esempio numerico',
      'Collegamento con KERS / MGU-K',
    ],
  },
  sim: {
    indexTitle: 'Simulatori',
    indexIntro: 'Scegli un simulatore: scena 3D, parametri e grafici in tempo reale.',
    theoryLink: 'Vai alla teoria',
    simplifiedModel: 'Modello semplificato',
    parameters: 'Parametri',
    formulas: 'Formule',
    plots: 'Grafici',
    notAvailable: 'Simulatore non ancora disponibile.',
    comingSoonBody:
      'Questo simulatore è in preparazione: qui compariranno la scena 3D, i parametri, le formule e i grafici.',
    open: 'Apri il simulatore',
    loadError: 'Impossibile caricare il simulatore.',
    scene: 'Scena',
    sceneLabel: 'Scena interattiva',
    formulasOverlay: 'Formule in evidenza',
    legend: 'Legenda',
    titles: {
      faraday: 'Flusso e legge di Faraday-Neumann',
      lenz: 'Legge di Lenz',
      'alternator-motor': 'Alternatore ⇄ motore (MGU-K)',
      'kers-braking': 'Frenata e recupero di energia',
      'kers-drive': 'MGU-K: accelerazione e frenata',
      'drive-sim': 'Guida: acceleratore e freno',
      'joule-transformer': 'Trasformatore e perdite Joule',
      'rl-energy': 'Autoinduzione, circuito RL, energia',
      'car-dynamics': 'Dinamica della vettura: frenata combinata MGU-K + freni',
      'mguk-teardown': 'MGU-K in frenata: spaccato 3D',
    },
  },
  plot: {
    emptyHint: 'Premi ▶ per avviare la simulazione',
  },
  errors: {
    notFound: 'Pagina non trovata.',
    backHome: 'Torna alla teoria',
    generic: 'Si è verificato un errore.',
  },
} as const;

/** Shape of the Italian string table. */
export type Strings = typeof it;

/** Short alias: `t.nav.theory`. */
export const t: Strings = it;
