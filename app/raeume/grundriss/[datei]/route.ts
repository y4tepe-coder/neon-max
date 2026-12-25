import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import units from '@/app/westpark/units.json'

// Hostinger serves files under public/ directly, bypassing Next.js response
// headers. Pre-render the 48 sheets once at build time to keep their URLs,
// download names and noindex headers together without rendering on request.
export const dynamic = 'force-static'
export const dynamicParams = false

const sheets = new Set(units.lots.map(({ id }) => 'Westpark-' + id + '.pdf'))

export function generateStaticParams() {
  return Array.from(sheets, (datei) => ({ datei }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ datei: string }> }) {
  const { datei } = await params
  if (!sheets.has(datei)) return new Response(null, { status: 404 })
  const sheet = await readFile(join(process.cwd(), 'medien', 'grundriss', datei))
  return new Response(new Uint8Array(sheet), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Length': String(sheet.byteLength),
      'Content-Disposition': 'inline; filename="' + datei + '"',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
    },
  })
}
