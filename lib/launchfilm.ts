import { statSync } from 'node:fs'
import { join } from 'node:path'
import type { Projekt } from '@/components/rundgang/typen'
import { filme } from './filme'

// Der Film bleibt optional, das Haus ist unabhängig davon verfügbar.
function available(project: Projekt, name: 'mp4' | 'vtt') {
  const file = statSync(join(process.cwd(), 'public', filme[project].path + '.' + name), {
    throwIfNoEntry: false,
  })
  return !!file && file.isFile() && file.size > 0
}

export function launchFilm(project: Projekt = 'villa') {
  if (!available(project, 'mp4')) return undefined
  return available(project, 'vtt') ? 'film-cc' : 'film'
}
