export type FaqEntry = {
  question: string
  answer: string
  link?: { href: string; label: string }
}

// Bewusst kurz: nur die wichtigsten Fragen. Antworten, die noch von offenen Entscheidungen
// abhängen (Preis, Dauer, Zahlung, Hosting-Standort, Antwortzeit), bleiben neutral.
export const faqEntries: FaqEntry[] = [
  {
    question: 'Was kostet meine Website?',
    answer: 'Das hängt vom Umfang ab. Nach einem kurzen Gespräch bekommen Sie ein Angebot.',
  },
  {
    question: 'Wie läuft ein Projekt ab?',
    answer: 'Wir sprechen kurz, Sie sehen eine Vorschau und geben frei. Erst dann geht die Website online.',
  },
  {
    question: 'Muss ich schon Texte und Bilder haben?',
    answer: 'Nein. Eine kurze Beschreibung Ihres Angebots reicht für den Anfang.',
  },
  {
    question: 'Kann ich später selbst etwas ändern?',
    answer: 'Ja, wenn Sie das möchten. Wir planen es dann von Anfang an mit ein.',
  },
  {
    question: 'Brauche ich Automationen?',
    answer: 'Nein. Die Website steht für sich. Automationen kommen nur dazu, wenn sie Ihnen Zeit sparen.',
    link: { href: '/automationen', label: 'Mehr zu Automationen' },
  },
  {
    question: 'Wie erreiche ich Sie?',
    answer: 'Über das Kontaktformular können Sie mir schreiben. Wenn Sie lieber telefonieren, wählen Sie eine Uhrzeit bei Calendly. Ich rufe Sie dann an.',
    link: { href: '/termin', label: 'Telefonat buchen' },
  },
]
