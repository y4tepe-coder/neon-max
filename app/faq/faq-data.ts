export type FaqEntry = {
  question: string
  answer: string
  link?: { href: string; label: string }
}

// Bewusst kurz: nur die wichtigsten Fragen. Antworten, die noch von offenen Entscheidungen
// abhängen (Dauer, Zahlung, Hosting-Standort, Antwortzeit), bleiben neutral.
export const faqEntries: FaqEntry[] = [
  {
    question: 'Was brauche ich für einen 3D-Rundgang?',
    answer:
      'Am besten eignen sich bemaßte Grundrisse, Schnitte und Ansichten aus Ihrem Architekturbüro. Bei einem Umbau helfen Fotos oder ein kurzes Video vom Bestand. Wenn Sie zwei Entwürfe vergleichen möchten, bringen Sie beide Planstände mit.',
    link: { href: '/3d-visualisierung#villa', label: 'Villa am Obstgarten erkunden' },
  },
  {
    question: 'Kann ich das Modell auf meiner Website zeigen?',
    answer:
      'Ja. Sie können es per Link weitergeben oder in eine bestehende Website einbinden lassen. Eine neue Website ist dafür nicht nötig.',
    link: { href: '/westpark?wohnung=A.05', label: 'Beispiel eines Wohnungslinks' },
  },
  {
    question: 'Was kostet mein Projekt?',
    answer:
      'Der Preis richtet sich nach dem Umfang. Im kostenlosen Erstgespräch besprechen wir, was Sie für Ihr Projekt brauchen. Danach erhalten Sie ein individuelles Angebot.',
    link: { href: '/leistungen#preise', label: 'Zum Einstiegspreis' },
  },
  {
    question: 'Wie läuft ein Projekt ab?',
    answer:
      'Wir klären, wen Sie erreichen möchten und welche Unterlagen vorliegen. Ich zeige Ihnen früh eine Vorschau, wir besprechen Änderungen und Sie geben das Ergebnis vor der Veröffentlichung frei.',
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
    question: 'Kann ich einzelne Wohnungen auf der Website zeigen?',
    answer:
      'Ja. Im Wohnungsfinder wählen Interessenten eine Wohnung an der Fassade aus und sehen Verfügbarkeit, Größe und Grundriss. Im Westpark können Sie das selbst ausprobieren.',
    link: { href: '/westpark', label: 'Westpark öffnen' },
  },
  {
    question: 'Brauche ich für den Rundgang eine App?',
    answer:
      'Der Rundgang öffnet sich im Browser auf dem Computer, Tablet oder Smartphone. Sie können sich umsehen, selbst gehen oder einen Raum direkt auswählen. Für die begehbare Ansicht muss Ihr Browser WebGL 2 unterstützen.',
    link: { href: '/westpark?wohnung=A.05', label: 'Wohnung A.05 ansehen' },
  },
  {
    question: 'Was ist der Unterschied zwischen Bildern und einem 3D-Modell?',
    answer:
      'Ein Rendering zeigt einen ausgewählten Blick auf das fertige Haus. In einem begehbaren Modell wählen Sie den Blickwinkel selbst. Für die Galerie berechne ich Licht, Schatten und Reflexionen in hoher Auflösung. Im Rundgang passt sich die Darstellung an Ihr Gerät an.',
    link: { href: '/galerie', label: 'Architekturgalerie ansehen' },
  },
  {
    question: 'Wie erreiche ich Sie?',
    answer:
      'Über das Kontaktformular können Sie mir schreiben. Wenn Sie lieber telefonieren, wählen Sie eine Uhrzeit bei Calendly. Ich rufe Sie dann an.',
    link: { href: '/termin', label: 'Telefonat buchen' },
  },
]
