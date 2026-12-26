import { ArrowUpRight } from 'lucide-react'
import StudioTransition from './StudioTransition'

export default function FounderSection() {
  return (
    <section id="ueber-neon" className="founder" aria-labelledby="founder-title">
      <div className="studio-wrap founder-layout">
        <div className="founder-copy">
          <p className="studio-label">Über NEON BW</p>
          <h1 id="founder-title" className="studio-title mt-5">
            Hallo, ich bin
            <br />
            Yasin Tepe.
          </h1>
          <p>
            In meinem Studio in Leinfelden-Echterdingen bei Stuttgart gestalte ich 3D-Visualisierungen und
            Websites.
          </p>
          <p>
            Sie haben schon einen Grundriss oder eine erste Idee? Ich begleite Sie persönlich vom ersten
            Entwurf bis zum begehbaren Modell oder Ihrer fertigen Website.
          </p>
          <a className="studio-link" href="#kontakt-formular">
            Schreiben Sie mir <ArrowUpRight size={17} aria-hidden />
          </a>
        </div>
        <StudioTransition>
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 600 340"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="vineyard"
                width="7"
                height="7"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(32)"
              >
                <path d="M0 0V7" stroke="currentColor" strokeWidth="1.25" />
              </pattern>
            </defs>
            <circle cx="398" cy="145" r="87" fill="#C5F74F" opacity=".34" />
            <g stroke="currentColor" strokeWidth="1.25" fill="none">
              <path pathLength="1" data-line="pointer" d="M383 74h-21l-18-22h-77" />
              <circle data-detail="" cx="383" cy="74" r="3.5" fill="#C5F74F" />
            </g>
            <text x="267" y="43" fill="currentColor" fontFamily="inherit" fontSize="18" fontWeight="550">
              Fernsehturm
            </text>
            <g stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
              <path
                pathLength="1"
                data-line="hills"
                d="M14 234Q85 170 150 197T270 223Q321 219 366 198T466 190Q517 201 582 174"
              />
              <path
                data-detail=""
                d="M15 247Q85 184 150 210M29 253Q90 204 131 215M455 201Q503 223 585 187M488 217Q534 225 579 201"
                strokeWidth="1"
              />
              <path pathLength="1" data-line="tower" d="M391 216L395 98H402L406 216" fill="#f0efe9" />
              <path
                data-detail=""
                d="M395 98L390 82H407L402 98M389 81H408V67H389ZM387 67H410M390 73H407M396 66L398 20H399L401 66"
                fill="#f0efe9"
              />
              <path data-detail="" d="M398 38H400M397 44H400M397 50H400M396 56H401M398 99V214" />
              <path
                pathLength="1"
                data-line="skyline"
                d="M39 267V252H54V236H73V249H84V228L103 213L121 228V252H131V241H148V214H154V200L162 183L170 200V215H176V241H190V208L199 192L207 208V236H228V246H239V229H256V250H268V207H281V202H287V207H314V202H320V207H333V247H347V235H364V246H380V223H404V239H424V226L443 211L462 226V248H478V237H495V250H511V237H521V229H536V237H546V253H562"
                fill="#f0efe9"
              />
              <path
                data-detail=""
                d="M151 220H173M162 183V173M199 192V185M158 229V234M166 229V234M99 235V239M107 235V239M278 218H323M281 226V232M292 226V232M303 226V232M314 226V232M437 231V236M447 231V236"
              />
              <path
                d="M20 272Q124 226 231 269T438 260Q510 230 582 265L582 310H20Z"
                fill="#f0efe9"
                stroke="none"
              />
              <path pathLength="1" data-line="vineyard" d="M20 272Q124 226 231 269T438 260Q510 230 582 265" />
              <path
                data-detail=""
                d="M36 281Q126 242 219 280M64 288Q137 260 195 284M391 291Q509 232 565 277M433 291Q510 255 545 280"
              />
              <path
                data-detail=""
                d="M137 309Q254 226 399 275L365 289Q267 259 137 309Z"
                fill="url(#vineyard)"
              />
              <path
                data-detail=""
                d="M167 311Q258 271 341 297M200 314Q263 289 312 302M93 151q12-4 18 5 4-12 17-11M141 131q8-2 12 4 3-7 11-7M488 115q10-2 15 5 4-8 13-7"
              />
            </g>
          </svg>
        </StudioTransition>
      </div>
    </section>
  )
}
