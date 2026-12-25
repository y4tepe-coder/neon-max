import s from './archiv.module.css'

// Graphic explanation of this specific floor plan. The view box registers the
// linework with the overhead view, so the furniture stays put during the wipe.
export default function Ideenskizze() {
  return (
    <svg className={s.draft} viewBox="0 0 850 478" aria-hidden="true" fill="none"
      stroke="#363932" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <g className={s.draw}>
        <path pathLength="1" d="M11 47 L218 49 M215 21 L217 80 M488 43 L831 42 M819 13 L818 301 M819 296 L781 289 M812 315 L812 425 L748 426 M36 39 L35 434 M42 426 L120 426"/>
        <path pathLength="1" d="M40 70Q42 270 40 416 M113 415Q433 419 753 413 M808 420L808 316 M806 299L807 46 M812 56L488 55 M488 29L488 85 M218 55L24 57" strokeWidth="4"/>
        <path pathLength="1" d="M42 412Q370 409 817 408 M109 405L117 426 M285 406L288 421 M509 401L512 428 M645 403L646 423 M752 402L751 426 M90 418L516 415 L768 415"/>
        <path pathLength="1" d="M42 69L104 103 L104 342 L40 370 M105 278L112 116 M77 134L77 288 M82 134L81 284 M734 86L797 67L796 235L744 238L740 90"/>
        <path pathLength="1" d="M542 72 Q566 68 577 75 L574 104 Q566 112 540 103 Z M643 75 Q653 68 677 74 L677 104 Q664 109 643 102 Z" strokeWidth="1.8"/>
      </g>
      <g className={s.draw} strokeWidth="2">
        <path pathLength="1" d="M147 106 Q276 108 428 104 L429 351 Q300 348 148 354 L147 103Z" stroke="#777668" strokeDasharray=".004 .006"/>
        <path pathLength="1" d="M340 116 Q337 89 366 93 Q415 88 422 105 L422 325 Q420 349 400 346 L285 347 Q262 344 266 317 L267 287 Q267 275 294 275 L346 276 L342 119Z" fill="#f9f7ef"/>
        <path pathLength="1" d="M398 105 Q399 220 401 328 Q361 332 294 330 M340 114 Q365 105 397 112 M344 162 Q369 166 397 162 M344 219 Q371 222 398 218 M345 276 Q365 280 403 273 M341 278L341 329"/>
        <path pathLength="1" d="M276 273L330 273 M346 101Q342 180 350 271 M416 119Q416 242 418 324" strokeWidth="1" />
        <path pathLength="1" d="M164 314 Q171 286 200 285 Q225 284 228 310 Q227 348 190 353 Q153 352 151 324 Q151 291 190 277 M159 306 Q155 341 191 343 Q219 342 231 325"/>
        <path pathLength="1" d="M242 211C239 181 271 168 297 190C330 220 296 253 256 236Q227 223 243 193 M249 153 C255 127 289 133 288 156 C284 190 236 184 249 148"/>
      </g>
      <g className={s.draw}>
        <path pathLength="1" d="M496 244 Q500 214 530 213 L658 214 Q694 215 693 251 Q696 292 655 293 L534 292 Q491 293 496 247Z" fill="#eae5d9"/>
        <path pathLength="1" d="M508 229 Q527 211 554 218 L650 216 M681 279Q669 292 625 289 L522 288" strokeWidth="1"/>
        {[518,565,612,659].map((x, i) => (
          <g key={x} transform={'translate(' + x + ' 253) rotate(' + [-3,2,-1,3][i] + ')'}>
            <path pathLength="1" d="M-16 -40 L-17 -61 Q-14 -78 -1 -77 Q16 -78 17 -62 L15 -39 M-20 -63 Q1 -87 20 -60"/>
            <path pathLength="1" d="M-16 39L-17 56 Q-15 70 1 71 Q14 71 17 55 L16 41 M-19 59 Q1 80 20 57" />
          </g>
        ))}
        <path pathLength="1" d="M583 252C581 230 605 238 601 254C599 265 578 260 583 248 M589 253L578 236 M589 250L599 232 M590 253L571 250 M593 254L606 250"/>
      </g>
      <g className={s.draw}>
        <path pathLength="1" stroke="#b2e839" strokeOpacity=".6" strokeWidth="18" d="M117 412 Q438 409 754 416"/>
        <path pathLength="1" d="M593 334 Q577 388 596 451 M578 430L597 455L607 432" strokeWidth="3"/>
      </g>
      <text className={s.note} x="561" y="382" fontSize="22" fontWeight="550" letterSpacing="-.6" textAnchor="end" fill="#30362c" stroke="none">Blick in den Garten</text>
    </svg>
  )
}
