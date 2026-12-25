import { permanentRedirect } from 'next/navigation'

// Previously issued profiles at /v/[slug] keep their own public path.
export default function FormerPackage() {
  permanentRedirect('/webdesign')
}
