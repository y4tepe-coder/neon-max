import { Plus } from 'lucide-react'
import styles from './ContactMessageForm.module.css'

export const services = [
  'Innenbilder',
  'Außenbilder',
  '3D-Rundgang',
  '360°-Tour',
  'Wohnungsfinder',
  'Projektwebsite',
] as const

export default function ProjectFields({ inputClass }: { inputClass: string }) {
  return (
    <details className={styles.project}>
      <summary>
        Projektdaten ergänzen <span>optional</span>
        <Plus size={18} aria-hidden />
      </summary>
      <div>
        <label>
          Projektart
          <select name="art" defaultValue="" className={inputClass}>
            <option value="">Noch offen</option>
            {['Einfamilienhaus', 'Mehrfamilienhaus', 'Wohnquartier', 'Umbau', 'Gewerbe', 'Sonstiges'].map(
              (kind) => (
                <option key={kind}>{kind}</option>
              ),
            )}
          </select>
        </label>
        <label>
          Wohneinheiten
          <input
            name="anzahl"
            type="number"
            step="1"
            min="1"
            max="10000"
            inputMode="numeric"
            placeholder="z. B. 12"
            className={inputClass}
          />
        </label>
        <label>
          Vorhandene Unterlagen
          <select name="plaene" defaultValue="" className={inputClass}>
            <option value="">Bitte wählen</option>
            {[
              'Noch keine',
              'Skizzen oder Fotos',
              'Bemaßte Grundrisse',
              'Grundrisse, Schnitte und Ansichten',
              'Digitales Modell',
            ].map((stage) => (
              <option key={stage} value={stage}>
                {stage === 'Grundrisse, Schnitte und Ansichten' ? 'Komplette Baupläne' : stage}
              </option>
            ))}
          </select>
        </label>
        <fieldset>
          <legend>Gewünschte Leistungen</legend>
          <div>
            {services.map((service) => (
              <label key={service}>
                <input name="leistungen" type="checkbox" value={service} />
                {service}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
    </details>
  )
}
