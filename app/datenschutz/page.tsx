import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Datenschutzerklärung',
  description: 'Informationen zum Datenschutz auf der Website von NEON BW.',
  robots: { index: false },
}

export default function DatenschutzPage() {
  return (
    <div className="pt-20 md:pt-24">
      <section className="py-24 md:py-32 bg-off-white">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <h1 className="text-[clamp(2rem,5.45vw,4.1rem)] font-medium leading-[1.05] tracking-[-.055em] text-text-dark mb-4">Datenschutz&shy;erklärung</h1>
          <p className="text-text-muted text-sm mb-10">Stand: Dezember 2026</p>

          <div className="space-y-8 text-text-muted">

            <div>
              <h2 className="text-lg font-semibold text-text-dark mb-2">1. Verantwortlicher</h2>
              <p>Yasin Tepe – NEON Webdesign & KI</p>
              <p>Egartstraße 2, 70771 Echterdingen</p>
              <p>E-Mail: <a href="mailto:y4tepe@gmail.com" className="font-medium text-text-dark underline decoration-neon decoration-2 underline-offset-4 hover:decoration-text-dark">y4tepe@gmail.com</a></p>
              <p>Telefon: +49 176 20170133</p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-text-dark mb-2">2. Allgemeines zur Datenverarbeitung</h2>
              <p className="leading-relaxed">
                Wir verarbeiten personenbezogene Daten grundsätzlich nur, soweit dies zur
                Bereitstellung einer funktionsfähigen Website sowie unserer Inhalte und
                Leistungen erforderlich ist. Die Verarbeitung personenbezogener Daten erfolgt
                regelmäßig nur nach Einwilligung des Nutzers. Eine Ausnahme gilt in solchen
                Fällen, in denen eine vorherige Einholung einer Einwilligung aus tatsächlichen
                Gründen nicht möglich ist und die Verarbeitung der Daten durch gesetzliche
                Vorschriften gestattet ist.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-text-dark mb-2">3. Erhobene Daten beim Website-Check</h2>
              <p className="leading-relaxed mb-3">
                Wenn Sie unseren kostenlosen Website-Check nutzen, erheben wir folgende Daten:
              </p>
              <ul className="list-disc list-inside space-y-1 leading-relaxed">
                <li>Ihre Website-URL (optional)</li>
                <li>Name Ihres Unternehmens (optional)</li>
                <li>Ihr Name und Ihre E-Mail-Adresse</li>
                <li>Ihre Antworten auf die Fragen des Checks</li>
                <li>Zeitpunkt der Anfrage</li>
              </ul>
              <p className="leading-relaxed mt-3">
                Diese Daten werden auf unserem Server gespeichert und ausschließlich zur
                Beantwortung Ihrer Anfrage und zur Kontaktaufnahme genutzt. Eine Weitergabe
                an Dritte erfolgt nicht. Rechtsgrundlage ist Art. 6 Abs. 1 lit. a DSGVO
                (Einwilligung) sowie Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung).
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-text-dark mb-2">4. Kontaktaufnahme per Formular, E-Mail oder WhatsApp</h2>
              <p className="leading-relaxed">
                Wenn Sie uns über das Kontaktformular, per E-Mail oder WhatsApp kontaktieren, werden die übermittelten
                Daten (Name, E-Mail-Adresse, Nachrichteninhalt) zum Zweck der Bearbeitung
                Ihrer Anfrage gespeichert. Das Formular sendet die Angaben über unseren E-Mail-Dienst an unser Gmail-Postfach.
                Für den Versand nutzen wir je nach Hosting den eingerichteten SMTP-Dienst, Resend
                oder den Maildienst unseres Webhosters. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse
                an der Beantwortung von Anfragen).
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-text-dark mb-2">
                5. Anfrage für NFC-Visitenkarten
              </h2>
              <p className="leading-relaxed mb-3">
                Wenn Sie den NFC-Konfigurator absenden, verarbeiten wir die von Ihnen
                eingegebenen Unternehmens-, Profil- und Kontaktdaten sowie Ihre Paketwahl und
                Nachricht. Diese Angaben werden per E-Mail an NEON übermittelt und zur Prüfung,
                Angebotserstellung und Rückmeldung genutzt. Ein für die Vorschau ausgewähltes
                Profilbild bleibt ausschließlich lokal in Ihrem Browser und wird nicht mit der
                Anfrage übertragen.
              </p>
              <p className="leading-relaxed">
                Rechtsgrundlage ist Art. 6 Abs. 1 lit. a DSGVO (Einwilligung) sowie Art. 6 Abs. 1
                lit. b DSGVO (Vertragsanbahnung). Die Angaben werden nur so lange aufbewahrt, wie
                dies für die Anfrage und mögliche gesetzliche Nachweispflichten erforderlich ist.
              </p>
            </div>

            <div id="calendly">
              <h2 className="text-lg font-semibold text-text-dark mb-2">6. Calendly (Terminbuchung)</h2>
              <p className="leading-relaxed">
                Für Telefontermine nutzen wir Calendly LLC (USA). Im Kontaktbereich wird der Kalender erst geladen,
                wenn Sie „Telefonat buchen“ wählen oder direkt zur Telefonansicht wechseln. Auf der
                separaten Terminseite lädt er, wenn Sie „Freie Termine anzeigen“ wählen. Dabei können Ihre IP-Adresse und Browserdaten in den USA verarbeitet
                und Cookies gesetzt werden. Wenn Sie uns ohne Kalender schreiben möchten, nutzen Sie
                die <a href="/kontakt" className="font-medium underline underline-offset-2">Nachrichtenseite</a> oder E-Mail.
              </p>
              <p className="mt-3 leading-relaxed">
                Wenn Sie einen Termin buchen, verarbeitet Calendly Ihren Namen, Ihre E-Mail-Adresse,
                Ihre Telefonnummer, den Termin und Ihre freiwilligen Angaben. Wir nutzen diese Daten
                zur Vorbereitung und Durchführung des Gesprächs. Auch beim Öffnen des direkten
                Buchungslinks besuchen Sie Calendly. Weitere Informationen finden Sie in den{' '}
                <a href="https://calendly.com/legal/privacy-notice" target="_blank" rel="noopener noreferrer"
                  className="font-medium text-text-dark underline decoration-neon decoration-2 underline-offset-4 hover:decoration-text-dark">
                  Datenschutzhinweisen von Calendly
                </a>.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-text-dark mb-2">7. WhatsApp</h2>
              <p className="leading-relaxed">
                Auf unserer Website binden wir einen Link zu WhatsApp (Meta Platforms Ireland
                Limited, 4 Grand Canal Square, Dublin 2, Irland) ein. Wenn Sie auf den
                WhatsApp-Button klicken, werden Sie zur WhatsApp-App weitergeleitet. Dabei
                werden Daten an Meta übermittelt. Wir haben keinen Einfluss auf die
                Datenverarbeitung durch WhatsApp. Weitere Informationen finden Sie in der
                Datenschutzerklärung von WhatsApp:{' '}
                <a
                  href="https://www.whatsapp.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-text-dark underline decoration-neon decoration-2 underline-offset-4 hover:decoration-text-dark"
                >
                  whatsapp.com/legal/privacy-policy
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-text-dark mb-2">8. Hosting & Server-Logs</h2>
              <p className="leading-relaxed">
                Diese Website wird auf Servern eines Hosting-Anbieters betrieben. Beim Aufruf
                unserer Website werden automatisch Informationen in sogenannten Server-Log-Dateien
                gespeichert, die Ihr Browser automatisch übermittelt. Dies sind: IP-Adresse,
                Datum und Uhrzeit der Anfrage, Browsertyp und -version, Betriebssystem,
                Referrer-URL. Diese Daten werden nicht mit anderen Datenquellen zusammengeführt
                und dienen ausschließlich der Gewährleistung eines störungsfreien Betriebs.
                Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-text-dark mb-2">9. Cookies</h2>
              <p className="leading-relaxed">
                Auf unseren eigenen Seiten setzen wir keine Tracking- oder Marketing-Cookies ein.
                Wenn Sie den Buchungskalender laden, kann Calendly eigene Cookies verwenden.
                Die Einstellungen dazu finden Sie im Kalender.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-text-dark mb-2">Merkliste im Wohnungsfinder</h2>
              <p className="leading-relaxed">
                Im Beispielprojekt Westpark können Sie zwei Wohnungen zum Vergleich vormerken.
                Die Auswahl bleibt im geöffneten Rundgang und wird beim Schließen verworfen.
                Wenn Sie den Link zu einer Wohnung kopieren, enthält er die Kennung der gewählten Beispielwohnung.
              </p>
            </div>
            <div id="kundenportal">
              <h2 className="text-lg font-semibold text-text-dark mb-2">Kundenportal und Projektunterlagen</h2>
              <p className="leading-relaxed mb-3">
                Wenn Sie uns Unterlagen über das Kundenportal übermitteln, verarbeiten wir Ihre
                Kontaktangaben, Antworten und ausgewählten Dateien zur Vorbereitung oder Durchführung
                Ihres Websiteauftrags (Art. 6 Abs. 1 Buchst. b DSGVO). Die im jeweiligen Formular
                gekennzeichneten Pflichtangaben werden für die Zuordnung der Abgabe benötigt.
                Sie können uns Unterlagen auch direkt per E-Mail übermitteln.
              </p>
              <p className="leading-relaxed">
                Hostinger speichert die Abgabe in einem privaten Projektordner. An unser Projektpostfach
                bei Gmail (Google) geht eine Eingangsmitteilung mit Rückfrageadresse, gegebenenfalls
                Projektname, Zeitpunkt, Dateianzahl und Ordnerverweis. Die hochgeladenen Dateien
                werden dieser Mitteilung nicht angehängt. Für die Aufbewahrung sind die Dauer
                der Projektbearbeitung, vereinbarte Folgeleistungen und gegebenenfalls gesetzliche
                Aufbewahrungspflichten für einzelne Geschäftsunterlagen maßgeblich.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-text-dark mb-2">10. Ihre Rechte</h2>
              <p className="leading-relaxed mb-3">
                Sie haben gegenüber uns folgende Rechte hinsichtlich der Sie betreffenden
                personenbezogenen Daten:
              </p>
              <ul className="list-disc list-inside space-y-1 leading-relaxed">
                <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
                <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
                <li>Recht auf Löschung (Art. 17 DSGVO)</li>
                <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
                <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
                <li>Recht auf Widerspruch (Art. 21 DSGVO)</li>
              </ul>
              <p className="leading-relaxed mt-3">
                Zur Geltendmachung Ihrer Rechte wenden Sie sich bitte an:{' '}
                <a href="mailto:y4tepe@gmail.com" className="font-medium text-text-dark underline decoration-neon decoration-2 underline-offset-4 hover:decoration-text-dark">
                  y4tepe@gmail.com
                </a>
              </p>
              <p className="leading-relaxed mt-3">
                Sie haben außerdem das Recht, sich bei der zuständigen Datenschutz-Aufsichtsbehörde
                zu beschweren. In Baden-Württemberg ist dies der Landesbeauftragte für den
                Datenschutz und die Informationsfreiheit Baden-Württemberg (LfDI BW).
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
