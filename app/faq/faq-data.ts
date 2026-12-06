export type FaqEntry = {
  question: string
  answer: string
  link?: { href: string; label: string }
}

export type FaqGroup = { id: string; title: string; entries: FaqEntry[] }

// Source: /workspace/neon-bw-faq/FAQ-Unterseite.md (6. Dezember 2026).
// Answers that still depend on open decisions by Yasin (Leistungsumfang, Dauer,
// Zahlung, Domain/Hosting, Hosting-Standort, Erstgespräch, Antwortzeit) are left out
// or kept neutral on purpose. Please add them once the facts are confirmed.
export const faqGroups: FaqGroup[] = [
  {
    id: 'angebot-und-ablauf',
    title: 'Angebot und Ablauf',
    entries: [
      {
        question: 'Bauen Sie auch kleine Websites?',
        answer: 'Ja. Der Umfang richtet sich danach, was Sie zeigen möchten und was Ihre Kundinnen und Kunden für eine Anfrage wissen müssen. Eine kleine, klare Website ist oft der bessere Start als viele unnötige Seiten.',
      },
      {
        question: 'Bauen Sie nur neue Websites – oder auch bestehende?',
        answer: 'Beides. Wir gestalten neue Websites und überarbeiten vorhandene Auftritte in Aufbau, Texten und Design.',
      },
      {
        question: 'Für wen ist NEON BW gedacht?',
        answer: 'Für Freelancer, Gründerinnen und Gründer, Selbstständige sowie Handwerk und kleine Betriebe, vor allem in der Region Stuttgart. Sie sprechen direkt mit Yasin Tepe in Leinfelden-Echterdingen.',
      },
      {
        question: 'Wie läuft ein typisches Projekt ab?',
        answer: 'Zuerst klären wir, was Ihre Besucherinnen und Besucher auf der Website finden sollen. Danach sehen Sie eine Vorschau und wir besprechen Änderungen. Online geht die Website erst nach Ihrer Freigabe.',
      },
      {
        question: 'Kann ich meine Website vorher sehen?',
        answer: 'Ja. Sie bekommen eine Vorschau und können Änderungen ansprechen. Veröffentlicht wird erst, wenn Sie zustimmen.',
      },
    ],
  },
  {
    id: 'inhalte',
    title: 'Inhalte und spätere Änderungen',
    entries: [
      {
        question: 'Muss ich schon Texte und Bilder haben?',
        answer: 'Nein. Eine kurze Beschreibung Ihres Angebots reicht für den Anfang. Wir schauen gemeinsam, was schon da ist und welche Texte oder Bilder noch fehlen.',
      },
      {
        question: 'Kann ich später Texte oder Bilder selbst ändern?',
        answer: 'Ja, wenn Sie das möchten. Wir planen das dann von Anfang an mit ein.',
      },
      {
        question: 'Ist die Website auf dem Handy gut lesbar?',
        answer: 'Ja. Die Website bleibt auf dem Handy und am Computer gut lesbar.',
      },
    ],
  },
  {
    id: 'kosten',
    title: 'Kosten und Zeitraum',
    entries: [
      {
        question: 'Was kostet meine Website?',
        answer: 'Der Preis hängt davon ab, wie viele Seiten Sie brauchen und ob Funktionen wie eine Terminbuchung dazukommen. Sie erhalten ein Angebot, sobald klar ist, was Sie brauchen. Den genauen Umfang halten wir fest, bevor die Arbeit beginnt.',
      },
      {
        question: 'Wie lange dauert es, bis die Website online ist?',
        answer: 'Das hängt vom Umfang ab. Den Termin stimmen wir ab, sobald klar ist, was gebaut werden soll.',
      },
    ],
  },
  {
    id: 'datenschutz',
    title: 'Datenschutz',
    entries: [
      {
        question: 'Ist die Website datenschutzkonform?',
        answer: 'Ja. Impressum, Datenschutzerklärung und das Kontaktformular richten wir passend ein. Auf neon-bw.de selbst werden keine Tracking- oder Marketing-Cookies eingesetzt.',
        link: { href: '/datenschutz', label: 'Zur Datenschutzerklärung' },
      },
    ],
  },
  {
    id: 'automationen',
    title: 'Automationen und Termine',
    entries: [
      {
        question: 'Kann eine Terminbuchung oder ein Kontaktformular dazugehören?',
        answer: 'Ja. Ein Kontaktformular oder eine Terminbuchung kann von Anfang an eingeplant werden, wenn Sie das möchten.',
      },
      {
        question: 'Was sind die Automationen von NEON BW?',
        answer: 'Damit lassen sich wiederkehrende Abläufe entlasten: Anfragen aufnehmen und weiterleiten, Termine in den Kalender übernehmen und Erinnerungen verschicken oder Anrufe auffangen und Rückrufe an Sie übergeben. Sie entscheiden, wann Sie selbst übernehmen.',
        link: { href: '/automationen', label: 'Mehr zu Automationen' },
      },
      {
        question: 'Brauche ich Automationen zwingend zur Website?',
        answer: 'Nein. Die Website steht für sich. Automationen kommen nur dazu, wenn sie Ihnen im Alltag wirklich Zeit sparen.',
      },
    ],
  },
  {
    id: 'kontakt',
    title: 'Kontakt',
    entries: [
      {
        question: 'Wie nehme ich Kontakt auf?',
        answer: 'Über das Kontaktformular, per E-Mail an y4tepe@gmail.com oder telefonisch unter +49 176 20170133.',
        link: { href: '/kontakt', label: 'Zum Kontaktformular' },
      },
    ],
  },
]
