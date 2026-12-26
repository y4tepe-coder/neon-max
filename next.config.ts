import type { NextConfig } from 'next'

const preview = process.env.NEXT_PUBLIC_NEON_PREVIEW === '1'

const nextConfig: NextConfig = {
  distDir: process.env.NODE_ENV === 'development' ? '.entwurf' : '.next',
  devIndicators: false,
  poweredByHeader: false,
  // Gallery and contact accept URL parameters. Keep their stable metadata in
  // <head> for every client, including link unfurlers without JavaScript.
  htmlLimitedBots: /.*/,
  // Docker copies public/ once, separately from the standalone Node server.
  outputFileTracingExcludes: { '/*': ['./public/**/*'] },
  output: preview ? undefined : 'standalone',
  webpack(config) {
    if (preview || process.env.NEON_LEAN_BUILD === '1') config.cache = false
    return config
  },
  async rewrites() {
    return [{ source: '/villa', destination: '/villa/index.html' }]
  },
  async headers() {
    const privateHeaders = [
      { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
      { key: 'Referrer-Policy', value: 'no-referrer' },
    ]
    return [
      {
        source: '/fonts/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }],
      },
      {
        source: '/:media(atelier|raum|raeume)/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
      },
      {
        source: '/raeume/:file(.*\\.(?:js|bin))',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=3600, must-revalidate' }],
      },
      // Public project sheets link back to a single, current finder.
      {
        source: '/raeume/grundriss/:file*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      ...(preview ? [{ source: '/:path*', headers: privateHeaders }] : []),
      {
        source: '/villa/:path*',
        headers: [
          ...privateHeaders,
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Permissions-Policy', value: 'geolocation=(), microphone=(), camera=()' },
        ],
      },
      { source: '/villa/b/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400' }] },
    ]
  },
  experimental: {
    cssChunking: 'strict',
    cpus: 1,
    webpackMemoryOptimizations: true,
    webpackBuildWorker: true,
  },
  images: {
    remotePatterns: [],
  },
  async redirects() {
    // Keep legacy forms, existing customer links, API calls and file downloads
    // on their original host. Only the public pages need a canonical redirect.
    const pages = [
      '/', '/projekte', '/leistungen', '/ueber-neon-bw', '/architekturvisualisierung', '/3d-visualisierung', '/villa-am-obstgarten', '/westpark', '/westpark/wohnen',
      '/doppelhaus', '/galerie', '/webdesign', '/faq', '/termin', '/kontakt', '/impressum', '/datenschutz',
    ]
    const legacy = [
      { source: '/preise', destination: '/leistungen#preise' },
      { source: '/ueber', destination: '/ueber-neon-bw' },
      { source: '/ueber-uns', destination: '/ueber-neon-bw' },
      { source: '/cases', destination: '/projekte' },
      { source: '/hofgaerten', destination: '/westpark' },
      { source: '/casa-vista', destination: '/doppelhaus' },
      { source: '/fuer-wen', destination: '/webdesign#fuer-wen' },
      { source: '/prozess', destination: '/webdesign#ablauf' },
      { source: '/portfolio', destination: '/galerie' },
    ]
    const canonical = [...pages.map((source) => ({ source, destination: source })), ...legacy].map(({ source, destination }) => ({
      source,
      has: [{ type: 'host' as const, value: 'www\\.neon-bw\\.de' }],
      destination: 'https://neon-bw.de' + destination,
      permanent: true,
    }))
    return [
      ...canonical,
      ...legacy.map((rule) => ({ ...rule, permanent: true })),
      {
        source: '/kundenportal',
        destination: '/kunden/website-d7f40a39bf624a5c',
        permanent: false,
      },
      {
        source: '/webdesign/:city',
        destination: '/webdesign',
        permanent: true,
      },
      {
        source: '/website-fuer/:industry',
        destination: '/webdesign',
        permanent: true,
      },
      {
        source: '/blog',
        destination: '/',
        permanent: true,
      },
      {
        source: '/blog/:slug*',
        destination: '/',
        permanent: true,
      },
      // Old removed routes → home, so existing inbound links don't 404
      { source: '/branchen', destination: '/', permanent: true },
      { source: '/branchen/:slug*', destination: '/', permanent: true },
    ]
  },
}

export default nextConfig
