import { NextResponse } from 'next/server'

// The old website check has been retired. Its former storage must stay private.
function retired() {
  return NextResponse.json({ error: 'Dieser Website-Check wurde eingestellt.', kontakt: '/kontakt' }, {
    status: 410,
    headers: { 'Cache-Control': 'no-store' },
  })
}

export const GET = retired
export const POST = retired
