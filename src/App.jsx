import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useCallback,
  useId,
} from 'react';

import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Menu,
  X,
} from 'lucide-react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import AnimatedContent from './component/AnimatedContent';
import Noise from './component/Noise';

import './App.css';

gsap.registerPlugin(ScrollTrigger);


/* =========================================
   ARCHITECTURAL ARTWORK
========================================= */

function ArchitecturalArtwork() {
  const uid = useId().replace(/:/g, '');
  return (
    <div className="artwork-stage">
      <div className="artwork-orbit" />

      <svg
        className="architectural-sculpture"
        viewBox="0 0 900 760"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="An abstract geometric architectural sculpture"
      >
        <defs>
          <linearGradient
            id={`${uid}-stone-front`}
            x1="250"
            y1="180"
            x2="620"
            y2="590"
          >
            <stop stopColor="#DED6CA" />
            <stop offset="1" stopColor="#B2A899" />
          </linearGradient>

          <linearGradient
            id={`${uid}-stone-side`}
            x1="500"
            y1="180"
            x2="740"
            y2="580"
          >
            <stop stopColor="#A99F91" />
            <stop offset="1" stopColor="#807669" />
          </linearGradient>

          <linearGradient
            id={`${uid}-stone-top`}
            x1="300"
            y1="80"
            x2="650"
            y2="280"
          >
            <stop stopColor="#F5F0E6" />
            <stop offset="1" stopColor="#D0C6B8" />
          </linearGradient>

          <filter
            id={`${uid}-sculpture-shadow`}
            x="-30%"
            y="-30%"
            width="170%"
            height="180%"
          >
            <feGaussianBlur stdDeviation="22" />
          </filter>

          <filter
            id={`${uid}-contact-shadow`}
            x="-50%"
            y="-100%"
            width="200%"
            height="300%"
          >
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        {/* Ground shadow */}
        <ellipse
          cx="475"
          cy="650"
          rx="290"
          ry="65"
          fill="#72695C"
          opacity=".18"
          filter={`url(#${uid}-sculpture-shadow)`}
        />

        {/* Tighter contact at the foot of the pedestal */}
        <ellipse
          cx="465"
          cy="727"
          rx="238"
          ry="19"
          fill="#51483D"
          opacity=".16"
          filter={`url(#${uid}-contact-shadow)`}
        />

        {/* Upper geometric form */}
        <path
          d="M340 160 L495 78 L700 178 L540 270 Z"
          fill={`url(#${uid}-stone-top)`}
        />

        <path
          d="M340 160 L540 270 L540 360 L340 255 Z"
          fill={`url(#${uid}-stone-front)`}
        />

        <path
          d="M540 270 L700 178 L700 274 L540 360 Z"
          fill={`url(#${uid}-stone-side)`}
        />

        {/* Main structure */}
        <path
          d="M220 300 L405 205 L680 340 L495 440 Z"
          fill={`url(#${uid}-stone-top)`}
        />

        {/* A soft cast shadow keeps the overlapping volumes distinct */}
        <ellipse
          cx="526"
          cy="365"
          rx="112"
          ry="15"
          fill="#554B40"
          opacity=".18"
          filter={`url(#${uid}-contact-shadow)`}
        />

        <path
          d="M220 300 L495 440 L495 645 L220 505 Z"
          fill={`url(#${uid}-stone-front)`}
        />

        <path
          d="M495 440 L680 340 L680 548 L495 645 Z"
          fill={`url(#${uid}-stone-side)`}
        />

        {/* Architectural inset */}
        <path
          d="M330 365 L445 424 L445 550 L330 492 Z"
          fill="#A99E8F"
          opacity=".72"
        />

        <path
          d="M330 365 L375 342 L490 402 L445 424 Z"
          fill="#F0E8DC"
          opacity=".78"
        />

        {/* Lower pedestal */}
        <path
          d="M175 580 L430 450 L755 585 L490 715 Z"
          fill="#DDD5C9"
        />

        <path
          d="M175 580 L490 715 L490 751 L175 616 Z"
          fill="#ACA496"
        />

        <path
          d="M490 715 L755 585 L755 621 L490 751 Z"
          fill="#81786C"
        />

        {/* Structural edge */}
        <path
          d="M220 300 L405 205 L680 340"
          stroke="#F8F4ED"
          strokeWidth="2"
          opacity=".65"
        />
      </svg>

      <span className="artwork-label artwork-label-top">
        STUDY 01 / MONOLITH
      </span>

      <span className="artwork-label artwork-label-bottom">
        A STUDY IN SHAPE
        <br />
        WEIGHT & BALANCE
      </span>
    </div>
  );
}


/* =========================================
   COLLECTION ARTWORK — 001 MASS
========================================= */

function MassArtwork() {
  const uid = useId().replace(/:/g, '');
  return (
    <div className="mass-artwork">
      <svg
        viewBox="0 0 600 620"
        width="100%"
        height="100%"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Original geometric sculpture made of interlocking stone forms"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Gallery lighting */}
          <linearGradient id={`${uid}-mass-wall`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#EDE7DC" />
            <stop offset="1" stopColor="#D9D0C2" />
          </linearGradient>

          <linearGradient id={`${uid}-mass-floor`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#D8D0C3" />
            <stop offset="1" stopColor="#E6DED1" />
          </linearGradient>

          {/* Limestone surfaces */}
          <linearGradient id={`${uid}-mass-top`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F1EADD" />
            <stop offset="1" stopColor="#D0C4B2" />
          </linearGradient>

          <linearGradient id={`${uid}-mass-front`} x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0" stopColor="#D9CFBF" />
            <stop offset="1" stopColor="#B7AA99" />
          </linearGradient>

          <linearGradient id={`${uid}-mass-side`} x1="0" y1="0" x2="1" y2="0.8">
            <stop offset="0" stopColor="#B6AA98" />
            <stop offset="1" stopColor="#8D8172" />
          </linearGradient>

          <linearGradient id={`${uid}-mass-beam-top`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F4EDE1" />
            <stop offset="1" stopColor="#D8CDBD" />
          </linearGradient>

          <filter
            id={`${uid}-mass-shadow`}
            x="-30%"
            y="-30%"
            width="160%"
            height="170%"
          >
            <feGaussianBlur stdDeviation="17" />
          </filter>

          {/* Very fine procedural stone grain */}
          
        </defs>

        {/* Background */}
        <rect
          width="600"
          height="620"
          fill={`url(#${uid}-mass-wall)`}
        />

        {/* Soft window light */}
        <path
          d="M0 0 H190 L65 430 H0 Z"
          fill="#FFFDF7"
          opacity=".30"
        />

        <path
          d="M195 0 H275 L165 400 H105 Z"
          fill="#FFFDF7"
          opacity=".14"
        />

        {/* Gallery floor */}
        <rect
          x="0"
          y="490"
          width="600"
          height="130"
          fill={`url(#${uid}-mass-floor)`}
        />

        <path
          d="M0 490 H600"
          stroke="#C8BDAE"
          strokeWidth="1"
          opacity=".55"
        />

        {/* Long cast shadow from the upper-left gallery light */}
        <path
          d="M220 448 L374 414 L600 506 L600 574 L370 522 L145 486 Z"
          fill="#5E554A"
          opacity=".15"
          filter={`url(#${uid}-mass-shadow)`}
        />
        <path
          d="M220 448 L374 414 L600 506 L600 574 L370 522 L145 486 Z"
          fill="#5E554A"
          opacity=".075"
        />

        {/* Ground contact shadow */}
        <ellipse
          cx="286"
          cy="501"
          rx="193"
          ry="52"
          fill="#655C50"
          opacity=".22"
          filter={`url(#${uid}-mass-shadow)`}
        />

        {/* Sculpture assembly — deliberately offset from the centre */}
        <g transform="translate(-24 0)">

          {/* Base plinth */}
          <path
            d="M105 465 L300 367 L495 465 L300 563 Z"
            fill="#E8DFD1"
          />

          <path
            d="M105 465 L300 563 L300 590 L105 492 Z"
            fill="#BDB1A1"
          />

          <path
            d="M300 563 L495 465 L495 492 L300 590 Z"
            fill="#998E7E"
          />

          {/* Rear vertical monolith */}
          <path
            d="M252 105 L331 65 L410 105 L331 145 Z"
            fill={`url(#${uid}-mass-top)`}
          />

          <path
            d="M252 105 L331 145 L331 289 L252 249 Z"
            fill={`url(#${uid}-mass-front)`}
          />

          <path
            d="M331 145 L410 105 L410 249 L331 289 Z"
            fill={`url(#${uid}-mass-side)`}
          />

          {/* Lower left volume */}
          <path
            d="M160 280 L239 240 L326 284 L247 324 Z"
            fill={`url(#${uid}-mass-top)`}
          />

          <path
            d="M160 280 L247 324 L247 451 L160 407 Z"
            fill={`url(#${uid}-mass-front)`}
          />

          <path
            d="M247 324 L326 284 L326 411 L247 451 Z"
            fill={`url(#${uid}-mass-side)`}
          />

          {/* Recessed central void */}
          <path
            d="M247 324 L326 284 L326 375 L247 415 Z"
            fill="#817665"
            opacity=".45"
          />

          <path
            d="M247 324 L326 284 L326 309 L247 349 Z"
            fill="#F2EADF"
            opacity=".55"
          />

          {/* Right-hand supporting volume */}
          <path
            d="M306 340 L383 301 L462 341 L385 380 Z"
            fill={`url(#${uid}-mass-top)`}
          />

          <path
            d="M306 340 L385 380 L385 461 L306 421 Z"
            fill={`url(#${uid}-mass-front)`}
          />

          <path
            d="M385 380 L462 341 L462 422 L385 461 Z"
            fill={`url(#${uid}-mass-side)`}
          />

          {/* Floating cantilevered beam */}
          <path
            d="M130 232 L215 189 L456 309 L371 352 Z"
            fill={`url(#${uid}-mass-beam-top)`}
          />

          <path
            d="M130 232 L371 352 L371 397 L130 277 Z"
            fill={`url(#${uid}-mass-front)`}
          />

          <path
            d="M371 352 L456 309 L456 354 L371 397 Z"
            fill={`url(#${uid}-mass-side)`}
          />

          {/* Fine illuminated edges */}
          <path
            d="M252 105 L331 65 L410 105"
            stroke="#FFF9EF"
            strokeWidth="1.5"
            opacity=".65"
          />

          <path
            d="M130 232 L215 189 L456 309"
            stroke="#FFFCF4"
            strokeWidth="1.5"
            opacity=".65"
          />

          <path
            d="M160 280 L239 240 L326 284"
            stroke="#FFF9EF"
            strokeWidth="1.2"
            opacity=".5"
          />

        </g>

        {/* Subtle gallery floor reflection */}
        <path
          d="M120 535 L300 603 L480 535"
          stroke="#F8F3EA"
          strokeWidth="1"
          opacity=".3"
        />
      </svg>
    </div>
  );
}


/* =========================================
   COLLECTION ARTWORK — 002 SPACE
========================================= */

function SpaceArtwork() {
  const uid = useId().replace(/:/g, '');
  return (
    <div className="space-artwork">
      <svg
        viewBox="0 0 600 620"
        width="100%"
        height="100%"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="An architectural limestone portal revealing a passage beyond"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Gallery environment */}
          <linearGradient
            id={`${uid}-space-wall`}
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop stopColor="#EEE8DE" />
            <stop offset="1" stopColor="#D9D0C3" />
          </linearGradient>

          <linearGradient
            id={`${uid}-space-floor`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop stopColor="#D4CCBE" />
            <stop offset="1" stopColor="#E7DFD3" />
          </linearGradient>

          {/* Limestone surfaces */}
          <linearGradient
            id={`${uid}-space-front`}
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop stopColor="#F1EADD" />
            <stop offset="1" stopColor="#C9BEAE" />
          </linearGradient>

          <linearGradient
            id={`${uid}-space-side`}
            x1="0"
            y1="0"
            x2="1"
            y2="0"
          >
            <stop stopColor="#B5A997" />
            <stop offset="1" stopColor="#857969" />
          </linearGradient>

          <linearGradient
            id={`${uid}-space-top`}
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop stopColor="#F5EEE2" />
            <stop offset="1" stopColor="#D4C8B8" />
          </linearGradient>

          {/* Light inside the passage */}
          <linearGradient
            id={`${uid}-space-depth`}
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop stopColor="#E6DDCF" />
            <stop offset="0.55" stopColor="#BEB19E" />
            <stop offset="1" stopColor="#827765" />
          </linearGradient>

          <linearGradient
            id={`${uid}-space-opening`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop stopColor="#8F8373" />
            <stop offset="1" stopColor="#C8BCA9" />
          </linearGradient>

          <filter
            id={`${uid}-space-shadow`}
            x="-30%"
            y="-30%"
            width="170%"
            height="180%"
          >
            <feGaussianBlur stdDeviation="19" />
          </filter>
        </defs>

        {/* =================================
            GALLERY ENVIRONMENT
        ================================= */}

        <rect
          width="600"
          height="620"
          fill={`url(#${uid}-space-wall)`}
        />

        {/* Soft light entering the gallery */}
        <path
          d="M0 0 H145 L35 440 H0 Z"
          fill="#FFFCF5"
          opacity=".24"
        />

        <path
          d="M175 0 H260 L125 460 H85 Z"
          fill="#FFFCF5"
          opacity=".12"
        />

        {/* Floor */}
        <rect
          x="0"
          y="490"
          width="600"
          height="130"
          fill={`url(#${uid}-space-floor)`}
        />

        <path
          d="M0 490 H600"
          stroke="#C7BCAA"
          strokeWidth="1"
          opacity=".55"
        />

        {/* Main cast shadow */}
        <ellipse
          cx="300"
          cy="496"
          rx="205"
          ry="55"
          fill="#655B4E"
          opacity=".25"
          filter={`url(#${uid}-space-shadow)`}
        />

        {/* =================================
            THE PASSAGE BEHIND THE PORTAL
        ================================= */}

        {/* Interior wall */}
        <path
          d="M220 212 H372 V440 H220 Z"
          fill={`url(#${uid}-space-depth)`}
        />

        {/* Distant architectural opening */}
        <path
          d="
            M254 415
            V291
            C254 253 273 228 296 228
            C319 228 338 253 338 291
            V415
            Z
          "
          fill={`url(#${uid}-space-opening)`}
        />

        {/* A second, darker space beyond */}
        <path
          d="
            M270 410
            V309
            C270 278 280 258 296 258
            C312 258 322 278 322 309
            V410
            Z
          "
          fill="#777060"
          opacity=".68"
        />

        {/* Distant light */}
        <path
          d="M278 300 C278 275 285 263 296 263 C307 263 314 275 314 300 V380 H278 Z"
          fill="#D6CBBB"
          opacity=".28"
        />

        {/* Floor visible through the opening */}
        <path
          d="M254 396 L338 396 L358 438 L234 438 Z"
          fill="#C9BDAA"
        />

        {/* Receding steps */}
        <path
          d="M255 365 L338 365 L347 378 H246 Z"
          fill="#E7DECF"
        />

        <path
          d="M246 378 L347 378 L356 390 H237 Z"
          fill="#BCAF9C"
        />

        <path
          d="M237 390 L356 390 L365 403 H228 Z"
          fill="#DED4C4"
        />

        <path
          d="M228 403 L365 403 L374 416 H219 Z"
          fill="#B6AA98"
        />

        {/* =================================
            PORTAL DEPTH / INNER REVEAL
        ================================= */}

        {/* Dark inner surface creates depth */}
        <path
          d="
            M216 426
            V272
            C216 210 250 174 293 174
            C336 174 370 210 370 272
            V426
            H346
            V273
            C346 224 323 200 293 200
            C263 200 240 224 240 273
            V426
            Z
          "
          fill="#A79B89"
          opacity=".78"
        />

        {/* =================================
            PORTAL OUTER ARCHITECTURE
        ================================= */}

        {/* Right-hand extruded side */}
        <path
          d="M405 128 L449 108 L449 455 L405 475 Z"
          fill={`url(#${uid}-space-side)`}
        />

        {/* Upper plane */}
        <path
          d="M145 105 L188 85 L449 108 L405 128 Z"
          fill={`url(#${uid}-space-top)`}
        />

        {/* Main front frame with an actual open centre */}
        <path
          d="
            M145 105
            L405 128
            L405 475
            L145 452
            Z

            M222 423
            L222 278
            C222 232 249 198 285 198
            C321 198 348 232 348 278
            L348 423
            Z
          "
          fill={`url(#${uid}-space-front)`}
          fillRule="evenodd"
        />

        {/* Inner vertical edge */}
        <path
          d="M348 278 C348 232 321 198 285 198"
          stroke="#F8F1E7"
          strokeWidth="2"
          opacity=".65"
        />

        {/* Left inner reveal */}
        <path
          d="
            M222 423
            L242 432
            L242 278
            C242 239 259 215 285 210
            L285 198
            C249 198 222 232 222 278
            Z
          "
          fill="#B9AE9D"
          opacity=".6"
        />

        {/* Right inner reveal */}
        <path
          d="
            M348 278
            C348 232 321 198 285 198
            V210
            C310 215 328 239 328 278
            V432
            L348 423
            Z
          "
          fill="#A79B89"
          opacity=".58"
        />

        {/* Outer architectural highlights */}
        <path
          d="M145 105 L188 85 L449 108"
          stroke="#FFF9F0"
          strokeWidth="2"
          opacity=".7"
        />

        <path
          d="M145 105 L145 452"
          stroke="#FAF4E9"
          strokeWidth="1.5"
          opacity=".55"
        />

        {/* =================================
            BASE PLINTH
        ================================= */}

        <path
          d="M115 465 L300 410 L485 465 L300 520 Z"
          fill="#E8DFD1"
        />

        <path
          d="M115 465 L300 520 L300 544 L115 489 Z"
          fill="#BDB1A1"
        />

        <path
          d="M300 520 L485 465 L485 489 L300 544 Z"
          fill="#948979"
        />

        {/* Floor reflection */}
        <path
          d="M165 551 L300 587 L435 551"
          stroke="#FFF9EF"
          strokeWidth="1.4"
          opacity=".3"
        />
      </svg>
    </div>
  );
}



/* =========================================
   COLLECTION ARTWORK — 003 FORM
   A continuous folded stone ribbon
========================================= */

function FormArtwork() {
  const uid = useId().replace(/:/g, '');
  return (
    <div className="form-artwork">
      <svg
        viewBox="0 0 600 620"
        width="100%"
        height="100%"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="A broad, folded limestone ribbon sculpture with a central opening"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Gallery environment */}
          <linearGradient
            id={`${uid}-form-wall`}
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop stopColor="#EDE7DC" />
            <stop offset="1" stopColor="#D5CCBE" />
          </linearGradient>

          <linearGradient
            id={`${uid}-form-floor`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop stopColor="#D4CCBE" />
            <stop offset="1" stopColor="#E8DFD2" />
          </linearGradient>

          {/* Main stone surface */}

          {/* Illuminated upper surface */}
          <linearGradient
            id={`${uid}-form-light`}
            x1="0"
            y1="0"
            x2=".9"
            y2="1"
          >
            <stop stopColor="#FFF9EF" />
            <stop offset=".55" stopColor="#E8DDCC" />
            <stop offset="1" stopColor="#CABCAB" />
          </linearGradient>

          {/* Dark underside */}
          <linearGradient
            id={`${uid}-form-under`}
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop stopColor="#B8AA98" />
            <stop offset="1" stopColor="#7D7162" />
          </linearGradient>

          {/* Interior face */}
          <linearGradient
            id={`${uid}-form-inside`}
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop stopColor="#AFA291" />
            <stop offset="1" stopColor="#766C5E" />
          </linearGradient>

          {/* Soft contact shadows */}
          <filter
            id={`${uid}-form-shadow`}
            x="-35%"
            y="-35%"
            width="170%"
            height="180%"
          >
            <feGaussianBlur stdDeviation="18" />
          </filter>

          <filter
            id={`${uid}-form-contact`}
            x="-30%"
            y="-30%"
            width="160%"
            height="160%"
          >
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>

        {/* =================================
            GALLERY ENVIRONMENT
        ================================= */}

        <rect
          width="600"
          height="620"
          fill={`url(#${uid}-form-wall)`}
        />

        {/* Natural window light */}
        <path
          d="M0 0 H160 L55 430 H0 Z"
          fill="#FFFDF7"
          opacity=".23"
        />

        <path
          d="M185 0 H260 L145 410 H105 Z"
          fill="#FFFDF7"
          opacity=".10"
        />

        {/* Gallery floor */}
        <rect
          x="0"
          y="490"
          width="600"
          height="130"
          fill={`url(#${uid}-form-floor)`}
        />

        <path
          d="M0 490 H600"
          stroke="#C9BEAF"
          strokeWidth="1"
          opacity=".5"
        />

        {/* Ground shadow */}
        <ellipse
          cx="302"
          cy="486"
          rx="190"
          ry="48"
          fill="#62584B"
          opacity=".23"
          filter={`url(#${uid}-form-shadow)`}
        />

        {/* =================================
            REAR HALF OF THE CONTINUOUS LOOP
        ================================= */}

        <path
          d="
            M130 438
            C92 360 128 254 213 198
            C296 143 408 155 469 222
            C529 288 504 376 438 422
            L400 373
            C449 337 466 287 432 247
            C390 197 309 190 241 237
            C177 281 154 357 190 411
            Z
          "
          fill={`url(#${uid}-form-under)`}
        />

        {/* Light along rear outer edge */}
        <path
          d="
            M130 438
            C92 360 128 254 213 198
            C296 143 408 155 469 222
          "
          stroke="#FFF8EB"
          strokeWidth="2"
          opacity=".75"
        />

        {/* Dark inner edge of loop */}
        <path
          d="
            M400 373
            C449 337 466 287 432 247
            C390 197 309 190 241 237
          "
          stroke="#7C7162"
          strokeWidth="3"
          opacity=".4"
        />

        {/* =================================
            MAIN FRONT FOLD
        ================================= */}

        {/* The broad ribbon wrapping over the loop */}
        <path
          d="
            M417 140
            C444 139 462 160 451 189
            C439 229 397 259 348 278
            C290 300 226 322 177 368
            C153 391 160 414 183 426
            C207 439 233 426 258 409
            L282 444
            C247 471 207 478 169 456
            C122 430 111 382 145 341
            C184 295 252 268 321 245
            C376 227 406 198 414 174
            C418 163 415 151 406 148
            Z
          "
          fill={`url(#${uid}-form-light)`}
        />

        {/* Left underside of the front fold */}
        <path
          d="
            M169 456
            C207 478 247 471 282 444
            L258 409
            C233 426 207 439 183 426
            C160 414 153 391 177 368
            L145 341
            C111 382 122 430 169 456
            Z
          "
          fill={`url(#${uid}-form-under)`}
          opacity=".9"
        />

        {/* Inner shadow where the ribbon turns */}
        <path
          d="
            M258 409
            C287 385 320 363 350 335
            C384 303 406 270 417 247
            L394 228
            C370 262 340 286 305 308
            C266 333 237 363 217 394
            Z
          "
          fill={`url(#${uid}-form-inside)`}
          opacity=".78"
        />

        {/* Upper surface catching the gallery light */}
        <path
          d="
            M417 140
            C444 139 462 160 451 189
            C439 229 397 259 348 278
            C290 300 226 322 177 368
          "
          stroke="#FFF9F0"
          strokeWidth="2.2"
          opacity=".8"
        />

        {/* Outer front rim */}
        <path
          d="
            M183 426
            C207 439 233 426 258 409
          "
          stroke="#F9F0E3"
          strokeWidth="2"
          opacity=".7"
        />

        {/* Visible thickness along the lower turn */}
        <path
          d="
            M282 444
            C247 471 207 478 169 456
            C122 430 111 382 145 341
          "
          stroke="#8F8373"
          strokeWidth="2"
          opacity=".48"
        />

        {/* Subtle fold highlight */}
        <path
          d="
            M348 278
            C397 259 439 229 451 189
          "
          stroke="#FFF8ED"
          strokeWidth="1.5"
          opacity=".55"
        />

        {/* =================================
            CONTACT SHADOWS
        ================================= */}

        <ellipse
          cx="303"
          cy="479"
          rx="137"
          ry="20"
          fill="#62584B"
          opacity=".23"
          filter={`url(#${uid}-form-contact)`}
        />

        {/* =================================
            STONE PEDESTAL
        ================================= */}

        <path
          d="M135 482 L300 435 L465 482 L300 530 Z"
          fill="#E8DFD1"
        />

        <path
          d="M135 482 L300 530 L300 555 L135 507 Z"
          fill="#BDB1A1"
        />

        <path
          d="M300 530 L465 482 L465 507 L300 555 Z"
          fill="#958A7A"
        />

        {/* Floor reflection */}
        <path
          d="M175 558 L300 586 L425 558"
          stroke="#F8F2E8"
          strokeWidth="1.2"
          opacity=".3"
        />
      </svg>
    </div>
  );
}


/* =========================================
   ALTERED STATES — ORIGINAL VECTOR STUDIES
   Built as native SVG artwork to share the
   authored, material-led language of Selected Forms.
========================================= */

function VoidArtwork() {
  const uid = useId().replace(/:/g, '');

  return (
    <div className="void-artwork">
      <svg
        viewBox="0 0 600 620"
        width="100%"
        height="100%"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="A sharply eroded limestone sculpture with two connected, smoothly carved openings"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id={`${uid}-void-wall`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#EEE8DE" />
            <stop offset="0.48" stopColor="#E4DED4" />
            <stop offset="1" stopColor="#D9D0C3" />
          </linearGradient>
          <linearGradient id={`${uid}-void-floor`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#D4CCBE" />
            <stop offset="1" stopColor="#E7DFD3" />
          </linearGradient>
          <linearGradient id={`${uid}-void-stone`} x1="0.12" y1="0.05" x2="0.9" y2="1">
            <stop stopColor="#D7C4AA" />
            <stop offset="0.22" stopColor="#B5A18A" />
            <stop offset="0.48" stopColor="#8D7B68" />
            <stop offset="0.72" stopColor="#6C5B4C" />
            <stop offset="1" stopColor="#B29B7F" />
          </linearGradient>
          <linearGradient id={`${uid}-void-facet`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#E2D0B7" stopOpacity=".92" />
            <stop offset="1" stopColor="#A28D74" stopOpacity=".18" />
          </linearGradient>
          <linearGradient id={`${uid}-void-shadow-face`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#45392F" stopOpacity=".2" />
            <stop offset="1" stopColor="#30271F" stopOpacity=".72" />
          </linearGradient>
          <linearGradient id={`${uid}-void-inner`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#4F4338" />
            <stop offset=".48" stopColor="#947F67" />
            <stop offset=".72" stopColor="#D3B998" />
            <stop offset="1" stopColor="#6B5947" />
          </linearGradient>
          <linearGradient id={`${uid}-void-plinth`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#E8DFD1" />
            <stop offset=".18" stopColor="#C9BEAE" />
            <stop offset="1" stopColor="#918575" />
          </linearGradient>
          <pattern id={`${uid}-void-grain-pattern`} width="38" height="34" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="7" r="1.1" fill="#F0DEC4" opacity=".42" />
            <circle cx="19" cy="15" r=".9" fill="#3F342B" opacity=".38" />
            <circle cx="31" cy="5" r=".8" fill="#F0DEC4" opacity=".32" />
            <circle cx="10" cy="27" r=".8" fill="#3F342B" opacity=".34" />
            <path d="M24 25 l5 -3" stroke="#E7D3B8" strokeWidth=".8" opacity=".34" />
          </pattern>
          <filter id={`${uid}-void-shadow`} x="-30%" y="-30%" width="170%" height="180%">
            <feGaussianBlur stdDeviation="17" />
          </filter>
          <filter id={`${uid}-void-grain`} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" seed="17" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="table" tableValues="0 .18" />
            </feComponentTransfer>
          </filter>
          <clipPath id={`${uid}-void-clip`}>
            <path d="M248 48 C261 43 270 57 283 60 L301 54 L318 70 L338 65 C351 69 359 84 371 91 L391 96 L398 119 L420 130 L414 151 L438 165 L430 188 L452 207 L440 228 L456 250 C459 267 441 280 446 298 L452 317 L430 335 L431 355 L409 375 L402 401 L377 417 L356 441 L329 438 L303 461 L277 448 L252 466 L229 449 L204 454 L185 433 L161 430 L158 407 L137 390 L149 365 L131 344 L144 319 L132 294 L149 270 L138 246 L157 224 L151 201 L170 180 L169 157 L192 141 L202 117 L225 109 L229 85 L248 75 Z" />
          </clipPath>
        </defs>

        {/* Shared warm gallery environment, aligned with Selected Forms. */}
        <rect width="600" height="620" fill={`url(#${uid}-void-wall)`} />
        <path d="M470 -20 H536 L235 490 H164 Z" fill="#FFFDF8" opacity=".22" />
        <path d="M535 -20 H574 L345 490 H301 Z" fill="#FFFDF8" opacity=".12" />
        <path d="M0 0 H150 L35 420 H0 Z" fill="#FFFDF8" opacity=".07" />
        <rect y="488" width="600" height="132" fill={`url(#${uid}-void-floor)`} />
        <path d="M0 488 H600" stroke="#C7BCAA" opacity=".55" />
        <path d="M0 518 L600 518" stroke="#FFFDF6" opacity=".16" />
        <ellipse cx="300" cy="478" rx="220" ry="39" fill="#62594C" opacity=".18" filter={`url(#${uid}-void-shadow)`} />

        {/* Jagged mineral silhouette. The broken shoulders and chipped perimeter
            replace the soft, almost circular mass from the first vector pass. */}
        <path
          d="
            M248 48 C261 43 270 57 283 60 L301 54 L318 70 L338 65
            C351 69 359 84 371 91 L391 96 L398 119 L420 130 L414 151
            L438 165 L430 188 L452 207 L440 228 L456 250
            C459 267 441 280 446 298 L452 317 L430 335 L431 355
            L409 375 L402 401 L377 417 L356 441 L329 438 L303 461
            L277 448 L252 466 L229 449 L204 454 L185 433 L161 430
            L158 407 L137 390 L149 365 L131 344 L144 319 L132 294
            L149 270 L138 246 L157 224 L151 201 L170 180 L169 157
            L192 141 L202 117 L225 109 L229 85 L248 75 Z
            M216 198 C239 165 282 146 326 157 C359 165 386 189 390 218
            C393 244 368 260 341 279 C314 298 286 320 256 320
            C224 320 198 300 190 271 C182 244 193 216 216 198 Z
            M291 325 C313 300 348 288 375 302 C399 314 409 341 397 367
            C385 392 359 412 330 407 C302 402 281 379 282 352
            C282 341 286 332 291 325 Z
          "
          fill={`url(#${uid}-void-stone)`}
          fillRule="evenodd"
          stroke="#D9C5A9"
          strokeOpacity=".36"
          strokeWidth="2"
          strokeLinejoin="bevel"
        />

        {/* Angular, broken planes across the outer mineral shell. */}
        <g clipPath={`url(#${uid}-void-clip)`}>
          <path d="M132 224 L183 174 L219 108 L263 76 L237 168 L197 235 L162 305 Z" fill="#453A31" opacity=".43" />
          <path d="M169 145 L220 111 L252 51 L278 64 L260 142 L224 190 L184 214 Z" fill={`url(#${uid}-void-facet)`} opacity=".72" />
          <path d="M350 73 L392 110 L426 127 L452 207 L416 196 L389 160 Z" fill="#E1CFB5" opacity=".26" />
          <path d="M130 319 L166 292 L180 350 L162 420 L135 387 Z" fill="#3F342B" opacity=".39" />
          <path d="M385 276 L448 250 L455 306 L418 356 L387 337 Z" fill="#4A3C30" opacity=".38" />
          <path d="M170 410 L216 426 L250 466 L208 457 L181 434 Z" fill="#3D322A" opacity=".48" />
          <path d="M286 443 L336 421 L375 416 L351 449 L300 464 Z" fill="#D9C4A8" opacity=".3" />

          {/* Eroded striations and chipped facets. */}
          <path d="M151 213 L184 180 L195 157" stroke="#E8D7C0" strokeWidth="5" opacity=".36" />
          <path d="M158 249 L185 222 L199 193" stroke="#44382F" strokeWidth="8" opacity=".34" />
          <path d="M171 334 L191 308 L194 278" stroke="#E5D2B8" strokeWidth="3" opacity=".32" />
          <path d="M392 128 L415 151 L425 181" stroke="#F1DEC3" strokeWidth="4" opacity=".38" />
          <path d="M410 372 L388 392 L381 416" stroke="#41362D" strokeWidth="7" opacity=".35" />
          <path d="M203 439 L230 449 L254 456" stroke="#E6D2B5" strokeWidth="3" opacity=".28" />
          <rect x="118" y="48" width="370" height="430" fill="#D7C2A6" opacity=".13" filter={`url(#${uid}-void-grain)`} />
          <rect x="118" y="48" width="370" height="430" fill={`url(#${uid}-void-grain-pattern)`} opacity=".38" />
        </g>

        {/* Two connected, irregularly carved apertures. Their edges are not
            perfect circles: they narrow into a smooth, flowing central bridge. */}
        {/* The cavities remain true openings; layered edge strokes describe their
            depth without filling the negative space. */}
        <path d="M216 198 C239 165 282 146 326 157 C359 165 386 189 390 218" stroke="#40352B" strokeWidth="19" strokeLinecap="round" opacity=".62" />
        <path d="M211 204 C240 166 283 151 324 160 C356 167 379 189 385 215" stroke="#E5D0B2" strokeWidth="11" strokeLinecap="round" opacity=".88" />
        <path d="M191 257 C194 285 220 310 254 317 C274 321 291 312 307 300" stroke="#E8D5BA" strokeWidth="8" strokeLinecap="round" opacity=".78" />
        <path d="M341 279 C363 264 384 245 390 223" stroke="#493C31" strokeWidth="9" strokeLinecap="round" opacity=".72" />
        <path d="M291 325 C313 300 348 288 375 302 C399 314 409 341 397 367" stroke="#3D332B" strokeWidth="17" strokeLinecap="round" opacity=".56" />
        <path d="M291 333 C314 304 348 295 372 307 C393 318 402 342 392 365" stroke="#E1C9A8" strokeWidth="10" strokeLinecap="round" opacity=".84" />
        <path d="M282 352 C282 379 302 402 330 407" stroke="#493C31" strokeWidth="8" strokeLinecap="round" opacity=".72" />

        {/* Sharp fractures, fine chips and mineral seams. */}
        <path d="M178 151 L202 164 L194 184 L211 198" stroke="#514337" strokeWidth="3" opacity=".72" />
        <path d="M181 151 L201 162 L196 174" stroke="#E6D2B6" strokeWidth="2" opacity=".66" />
        <path d="M402 143 L421 160 L414 178 L433 191" stroke="#463A30" strokeWidth="3" opacity=".72" />
        <path d="M148 365 L172 351 L186 365 L178 385" stroke="#DCC7A9" strokeWidth="2.5" opacity=".66" />
        <path d="M397 402 L416 385 L432 393 L420 414" stroke="#41362D" strokeWidth="3" opacity=".56" />
        <path d="M231 448 L249 438 L264 451" stroke="#E9D7BD" strokeWidth="2.5" opacity=".58" />

        {/* Front-facing stone plinth, echoing the approved studio render. */}
        <ellipse cx="300" cy="505" rx="222" ry="24" fill="#62594C" opacity=".15" filter={`url(#${uid}-void-shadow)`} />
        <path d="M87 445 H513 V459 H87 Z" fill="#E8DFD1" />
        <path d="M87 459 H513 V514 H87 Z" fill={`url(#${uid}-void-plinth)`} />
        <path d="M87 459 H160 V514 H87 Z" fill="#AFA392" opacity=".2" />
        <path d="M87 459 H513" stroke="#FBF5EA" strokeWidth="1.5" opacity=".78" />
        <path d="M513 459 V514" stroke="#8E8374" strokeWidth="1.5" opacity=".35" />
        <path d="M110 522 H490" stroke="#C9BFAF" strokeWidth="1" opacity=".28" />
      </svg>
    </div>
  );
}

function PleatArtwork() {
  const uid = useId().replace(/:/g, '');

  const foldedPanels = [
    { path: 'M164 272 C169 204 185 171 215 151 L250 420 C225 434 206 431 196 425 Z', fill: 'light' },
    { path: 'M215 151 C239 113 268 98 297 92 L310 425 L250 420 Z', fill: 'mid' },
    { path: 'M297 92 C326 86 351 98 375 119 L366 432 L310 425 Z', fill: 'light' },
    { path: 'M375 119 C405 140 430 172 448 207 L422 438 L366 432 Z', fill: 'dark' },
    { path: 'M448 207 C467 236 477 263 480 291 L450 447 L422 438 Z', fill: 'light' },
  ];

  const panelFills = {
    light: `url(#${uid}-pleat-light)`,
    mid: `url(#${uid}-pleat-mid)`,
    dark: `url(#${uid}-pleat-dark)`,
  };

  return (
    <div className="pleat-artwork">
      <svg
        viewBox="0 0 600 620"
        width="100%"
        height="100%"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="A sculptural folded-metal screen made from five tall angled planes with sharp accordion ridges"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id={`${uid}-pleat-wall`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#EEE9E0" />
            <stop offset="1" stopColor="#D8D0C5" />
          </linearGradient>
          <linearGradient id={`${uid}-pleat-floor`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#D8D0C4" />
            <stop offset="1" stopColor="#EAE3D9" />
          </linearGradient>
          <linearGradient id={`${uid}-pleat-light`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#F6EBDD" />
            <stop offset=".42" stopColor="#DCCBB5" />
            <stop offset="1" stopColor="#A28F77" />
          </linearGradient>
          <linearGradient id={`${uid}-pleat-mid`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#D8C5AB" />
            <stop offset=".52" stopColor="#A48F76" />
            <stop offset="1" stopColor="#766653" />
          </linearGradient>
          <linearGradient id={`${uid}-pleat-dark`} x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#8A765F" />
            <stop offset=".55" stopColor="#C5B196" />
            <stop offset="1" stopColor="#786753" />
          </linearGradient>
          <linearGradient id={`${uid}-pleat-edge`} x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#F8F0E4" />
            <stop offset=".5" stopColor="#BDAA91" />
            <stop offset="1" stopColor="#796854" />
          </linearGradient>
          <linearGradient id={`${uid}-pleat-plinth`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#E7DED2" />
            <stop offset="1" stopColor="#A99B88" />
          </linearGradient>
          <filter id={`${uid}-pleat-shadow`} x="-30%" y="-30%" width="170%" height="180%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <clipPath id={`${uid}-pleat-screen-clip`}>
            <path d="M164 272 C169 204 185 171 215 151 C239 113 268 98 297 92 C326 86 351 98 375 119 C405 140 430 172 448 207 C467 236 477 263 480 291 L450 447 C422 438 394 434 366 432 L310 425 L250 420 C225 434 206 431 196 425 Z" />
          </clipPath>
        </defs>

        {/* Warm mineral studio, matching the light and floor treatment of Selected Forms. */}
        <rect width="600" height="620" fill={`url(#${uid}-pleat-wall)`} />
        <path d="M0 0 H150 L54 466 H0 Z" fill="#FFFDF8" opacity=".22" />
        <path d="M188 0 H270 L151 456 H103 Z" fill="#FFFDF8" opacity=".1" />
        <rect y="488" width="600" height="132" fill={`url(#${uid}-pleat-floor)`} />
        <path d="M0 488 H600" stroke="#C9BFAF" strokeWidth="1" opacity=".62" />
        <path d="M0 518 H600" stroke="#F7F1E8" strokeWidth="1" opacity=".24" />
        <ellipse cx="320" cy="487" rx="190" ry="30" fill="#65594A" opacity=".17" filter={`url(#${uid}-pleat-shadow)`} />

        {/* Shadowed reverse edge gives the folded sheet a little physical thickness. */}
        <path
          d="M176 278 C181 210 198 176 229 157 C252 120 281 106 309 101 C341 95 365 107 389 128 C420 150 445 181 463 216 C482 246 491 273 494 301 L465 455 C436 447 408 442 380 440 L324 433 L264 428 C238 441 220 438 209 432 Z"
          fill="#746451"
          opacity=".15"
          transform="translate(9 8)"
        />

        {/* Five broad planes form one upright concertina screen. Each plane turns
            slightly against the next, creating crisp alternating light and shade. */}
        <g clipPath={`url(#${uid}-pleat-screen-clip)`}>
          {foldedPanels.map((panel, index) => (
            <path
              key={index}
              d={panel.path}
              fill={panelFills[panel.fill]}
              stroke="#8D7B66"
              strokeOpacity=".36"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          ))}

          {/* Deep crease valleys alternate with narrow illuminated ridges. */}
          <g strokeLinecap="round" fill="none">
            <path d="M215 151 L250 420" stroke="#F9F1E6" strokeWidth="5" opacity=".88" />
            <path d="M219 154 L254 419" stroke="#766653" strokeWidth="2" opacity=".46" />
            <path d="M297 92 L310 425" stroke="#776653" strokeWidth="6" opacity=".54" />
            <path d="M291 99 L304 423" stroke="#FFF8EC" strokeWidth="2.5" opacity=".76" />
            <path d="M375 119 L366 432" stroke="#F9F1E6" strokeWidth="5" opacity=".86" />
            <path d="M381 123 L372 433" stroke="#756451" strokeWidth="2.5" opacity=".48" />
            <path d="M448 207 L422 438" stroke="#796754" strokeWidth="5" opacity=".58" />
            <path d="M443 207 L417 436" stroke="#FFF8EC" strokeWidth="2.5" opacity=".72" />
          </g>

          {/* Fine horizontal striations catch the light like brushed metal. */}
          <path d="M180 235 C255 216 361 213 465 255" stroke="#FFF7EA" strokeWidth="1.2" opacity=".2" />
          <path d="M185 252 C270 235 373 236 473 277" stroke="#776653" strokeWidth="1" opacity=".16" />
        </g>

        {/* Clean perimeter and the sharp top ridge sequence. */}
        <path
          d="M164 272 C169 204 185 171 215 151 C239 113 268 98 297 92 C326 86 351 98 375 119 C405 140 430 172 448 207 C467 236 477 263 480 291"
          stroke="#F8F0E4"
          strokeWidth="2.4"
          opacity=".84"
        />
        <path d="M196 425 C206 431 225 434 250 420 L310 425 L366 432 L422 438 L450 447" stroke="#786652" strokeWidth="3" opacity=".45" />

        {/* Narrow hinge and a restrained support: this is a folded screen, not a loop. */}
        <path d="M290 425 L326 425 L340 474 L276 474 Z" fill={`url(#${uid}-pleat-edge)`} stroke="#9E8C75" strokeWidth="1.3" />
        <path d="M300 429 L313 429 L321 473 L293 473 Z" fill="#F8F0E4" opacity=".58" />
        <path d="M278 472 H338 V482 H278 Z" fill="#9D8B75" opacity=".6" />

        {/* Low stone display plinth. */}
        <path d="M119 474 L307 438 L481 474 L300 512 Z" fill="#E8DFD2" />
        <path d="M119 474 L300 512 L300 537 L119 499 Z" fill="#BEB2A2" />
        <path d="M300 512 L481 474 L481 499 L300 537 Z" fill="#918575" />
        <path d="M119 474 L307 438 L481 474" stroke="#FFF9EF" strokeWidth="1.5" opacity=".8" />
        <ellipse cx="300" cy="535" rx="156" ry="17" fill="#746959" opacity=".12" filter={`url(#${uid}-pleat-shadow)`} />
      </svg>
    </div>
  );
}
function RefractArtwork() {
  const uid = useId().replace(/:/g, '');

  return (
    <div className="refract-artwork">
      <svg
        viewBox="0 0 600 620"
        width="100%"
        height="100%"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="An optical glass sculpture made from intersecting curved transparent surfaces"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id={`${uid}-refract-wall`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ECE7DE" />
            <stop offset="1" stopColor="#D8D0C5" />
          </linearGradient>
          <linearGradient id={`${uid}-refract-floor`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#D6CEC2" />
            <stop offset="1" stopColor="#E9E2D8" />
          </linearGradient>
          <linearGradient id={`${uid}-glass-one`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#FFFFFF" stopOpacity=".55" />
            <stop offset=".28" stopColor="#DDE7E6" stopOpacity=".16" />
            <stop offset=".55" stopColor="#F7E5D0" stopOpacity=".34" />
            <stop offset=".78" stopColor="#C6D7D8" stopOpacity=".18" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity=".48" />
          </linearGradient>
          <linearGradient id={`${uid}-glass-two`} x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="#FFFFFF" stopOpacity=".12" />
            <stop offset=".32" stopColor="#E8D4BD" stopOpacity=".32" />
            <stop offset=".62" stopColor="#D9E5E5" stopOpacity=".15" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity=".5" />
          </linearGradient>
          <linearGradient id={`${uid}-glass-edge`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#FFFFFF" stopOpacity=".95" />
            <stop offset=".48" stopColor="#A9B9B8" stopOpacity=".7" />
            <stop offset=".72" stopColor="#D8B997" stopOpacity=".78" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity=".9" />
          </linearGradient>
          <linearGradient id={`${uid}-refract-plinth`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#E9E0D3" />
            <stop offset="1" stopColor="#C2B6A6" />
          </linearGradient>
          <filter id={`${uid}-glass-shadow`} x="-30%" y="-30%" width="170%" height="180%">
            <feGaussianBlur stdDeviation="15" />
          </filter>
          <filter id={`${uid}-caustic-blur`} x="-30%" y="-100%" width="160%" height="300%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        <rect width="600" height="620" fill={`url(#${uid}-refract-wall)`} />
        <path d="M0 0 H175 L78 430 H0 Z" fill="#FFFDF8" opacity=".19" />
        <path d="M216 0 H275 L176 405 H132 Z" fill="#FFFDF8" opacity=".08" />
        <rect x="0" y="490" width="600" height="130" fill={`url(#${uid}-refract-floor)`} />
        <path d="M0 490 H600" stroke="#C9BFB1" opacity=".55" />
        <ellipse cx="306" cy="488" rx="174" ry="27" fill="#746858" opacity=".17" filter={`url(#${uid}-glass-shadow)`} />

        {/* Faint refraction pools on the gallery floor. */}
        <g filter={`url(#${uid}-caustic-blur)`} opacity=".48">
          <path d="M150 516 C206 496 245 502 291 518 C335 534 382 528 445 510" stroke="#D6B991" strokeWidth="5" />
          <path d="M177 529 C230 512 267 515 315 530 C357 543 397 536 432 525" stroke="#B9CDCD" strokeWidth="3" />
        </g>

        {/* Rear glass loop: a tall curved sheet, almost transparent at its centre. */}
        <path
          d="M224 113 C282 75 369 78 417 122 C464 166 460 229 420 275 C389 311 352 340 337 389 C329 414 335 442 353 462 L311 472 C285 439 284 402 300 367 C319 324 362 291 389 255 C422 211 424 165 391 137 C354 106 294 111 244 151 Z"
          fill={`url(#${uid}-glass-one)`}
          stroke={`url(#${uid}-glass-edge)`}
          strokeWidth="2.2"
        />
        <path d="M231 116 C289 81 363 84 408 127 C448 165 447 218 413 259" stroke="#FFFFFF" strokeWidth="3" opacity=".72" />
        <path d="M244 151 C293 119 352 114 389 137" stroke="#AFC2C2" strokeWidth="1.6" opacity=".55" />

        {/* Crossing glass plane: a lower, wider loop passing through the first. */}
        <path
          d="M142 251 C182 195 253 178 316 201 C385 226 425 282 408 339 C396 379 358 409 312 423 C262 438 206 423 173 390 L200 360 C224 384 263 395 298 386 C336 377 365 354 372 325 C383 283 348 245 303 229 C257 213 205 227 169 271 Z"
          fill={`url(#${uid}-glass-two)`}
          stroke={`url(#${uid}-glass-edge)`}
          strokeWidth="2.2"
        />
        <path d="M144 251 C182 198 253 181 316 204 C373 225 409 270 408 315" stroke="#FFFFFF" strokeWidth="3" opacity=".76" />
        <path d="M173 390 C208 421 261 434 312 423" stroke="#A9BDBC" strokeWidth="2" opacity=".56" />

        {/* A narrower curved ribbon intersects the two planes and creates the optical knot. */}
        <path
          d="M347 93 C376 112 389 145 376 180 C363 215 326 238 289 261 C249 286 223 315 225 348 C227 376 248 397 280 408 L264 439 C214 423 184 390 184 350 C184 305 218 269 265 239 C309 211 343 190 354 161 C364 134 356 115 335 101 Z"
          fill="#F7F3EA"
          fillOpacity=".19"
          stroke="#FDFBF5"
          strokeWidth="2.4"
          strokeOpacity=".82"
        />
        <path d="M347 93 C376 112 389 145 376 180 C363 215 326 238 289 261" stroke="#D1B89A" strokeWidth="1.6" opacity=".68" />
        <path d="M225 348 C227 376 248 397 280 408" stroke="#AFC3C3" strokeWidth="2" opacity=".7" />

        {/* Restrained chromatic edges: hints of dispersion, never a rainbow effect. */}
        <path d="M414 132 C452 175 447 222 416 265" stroke="#C7D8D8" strokeWidth="2" opacity=".62" />
        <path d="M412 137 C448 179 442 222 411 260" stroke="#E4C7A7" strokeWidth="1.2" opacity=".64" />
        <path d="M153 263 C194 207 253 191 309 211" stroke="#F7E7D6" strokeWidth="1.5" opacity=".74" />
        <path d="M306 388 C340 377 368 351 375 324" stroke="#F8F5ED" strokeWidth="2" opacity=".8" />
        <path d="M354 100 C374 126 377 147 365 176" stroke="#FFFFFF" strokeWidth="1.4" opacity=".82" />

        {/* Pedestal keeps the piece grounded in the same gallery world. */}
        <path d="M133 468 L300 426 L467 468 L300 510 Z" fill={`url(#${uid}-refract-plinth)`} />
        <path d="M133 468 L300 510 L300 542 L133 500 Z" fill="#BDB1A1" />
        <path d="M300 510 L467 468 L467 500 L300 542 Z" fill="#928778" />
        <path d="M133 468 L300 426 L467 468" stroke="#FBF5EA" strokeWidth="1.5" opacity=".72" />
      </svg>
    </div>
  );
}



/* =========================================
   NAVIGATION
========================================= */

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const menuToggleRef = useRef(null);

  // Keep the navigation's quiet underline aligned with the section currently
  // occupying the main reading area of the viewport.
  useEffect(() => {
    const sectionIds = ['exhibition', 'collection', 'altered-states', 'about', 'contact'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length || !('IntersectionObserver' in window)) return undefined;

    const visibleSections = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        if (!visibleSections.size) return;

        const currentSection = [...visibleSections.entries()]
          .sort((a, b) => b[1] - a[1])[0]?.[0];

        if (currentSection) setActiveSection(currentSection);
      },
      {
        root: null,
        rootMargin: '-30% 0px -58% 0px',
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      visibleSections.clear();
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    const handlePointerDown = (event) => {
      const header = menuToggleRef.current?.closest('.site-header');
      if (header && !header.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 760) setIsMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMenuOpen]);

  const closeMobileMenu = () => setIsMenuOpen(false);
  const collectionIsActive = activeSection === 'collection' || activeSection === 'altered-states';

  return (
    <header className="site-header">
      <a href="#home" className="brand" onClick={closeMobileMenu}>
        <span className="brand-name">MOTION DECK</span>
        <span className="brand-divider" />
        <span className="brand-description">
          ART, OBJECTS & EXPERIMENTS
        </span>
      </a>

      <nav className="main-navigation" aria-label="Main navigation">
        <a href="#exhibition" aria-current={activeSection === 'exhibition' ? 'location' : undefined}>EXHIBITIONS</a>
        <a href="#collection" aria-current={collectionIsActive ? 'location' : undefined}>COLLECTION</a>
        <a href="#about" aria-current={activeSection === 'about' ? 'location' : undefined}>ABOUT</a>
        <a href="#contact" aria-current={activeSection === 'contact' ? 'location' : undefined}>CONTACT</a>
      </nav>

      <a
        href="#exhibition"
        className="header-mark"
        aria-label="Explore the gallery"
      >
        <ArrowUpRight size={17} strokeWidth={1.5} />
      </a>

      <button
        ref={menuToggleRef}
        type="button"
        className="mobile-menu-toggle"
        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isMenuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        {isMenuOpen ? (
          <X size={19} strokeWidth={1.5} />
        ) : (
          <Menu size={19} strokeWidth={1.5} />
        )}
      </button>

      <nav
        id="mobile-navigation"
        className="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!isMenuOpen}
      >
        <a href="#exhibition" aria-current={activeSection === 'exhibition' ? 'location' : undefined} onClick={closeMobileMenu}>Exhibitions</a>
        <a href="#collection" aria-current={collectionIsActive ? 'location' : undefined} onClick={closeMobileMenu}>Collection</a>
        <a href="#about" aria-current={activeSection === 'about' ? 'location' : undefined} onClick={closeMobileMenu}>About</a>
        <a href="#contact" aria-current={activeSection === 'contact' ? 'location' : undefined} onClick={closeMobileMenu}>Contact</a>
      </nav>
    </header>
  );
}

/* =========================================
   KOKONUT UI — SCROLL INDEX
   A restrained, theme-adapted section rail for the exhibition.
   It follows the Kokonut interaction model: active ticks, hover labels,
   click-to-jump, keyboard navigation and pointer scrubbing.
========================================= */

const scrollIndexSections = [
  { id: 'home', label: 'Home' },
  { id: 'exhibition', label: 'The Exhibition' },
  { id: 'collection', label: 'Selected Forms' },
  { id: 'altered-states', label: 'Altered States' },
  { id: 'about', label: 'About' },
  { id: 'closing-note', label: 'Closing Note' },
];

function ScrollIndex() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const railRef = useRef(null);
  const dragRef = useRef({ active: false, pointerId: null });
  const lastScrubbedIndex = useRef(-1);

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      frame = 0;
      const markerLine = window.innerHeight * 0.38;
      let nextIndex = 0;

      scrollIndexSections.forEach((section, index) => {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= markerLine) {
          nextIndex = index;
        }
      });

      const atPageEnd = window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;
      if (atPageEnd) nextIndex = scrollIndexSections.length - 1;

      setActiveIndex((current) => current === nextIndex ? current : nextIndex);
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    };

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const jumpToSection = (index, immediate = false) => {
    const section = scrollIndexSections[index];
    const element = section && document.getElementById(section.id);
    if (!element) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = window.scrollY + element.getBoundingClientRect().top - 22;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: immediate || reducedMotion ? 'auto' : 'smooth',
    });
    setActiveIndex(index);
  };

  const scrubToPointer = (clientY) => {
    const rail = railRef.current;
    if (!rail) return;

    const rect = rail.getBoundingClientRect();
    const fraction = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const index = Math.round(fraction * (scrollIndexSections.length - 1));

    if (index !== lastScrubbedIndex.current) {
      lastScrubbedIndex.current = index;
      jumpToSection(index, true);
    }
  };

  const handleRailPointerDown = (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    if (event.target.closest('button')) return;

    dragRef.current = { active: true, pointerId: event.pointerId };
    lastScrubbedIndex.current = -1;
    event.currentTarget.setPointerCapture(event.pointerId);
    scrubToPointer(event.clientY);
  };

  const handleRailPointerMove = (event) => {
    if (!dragRef.current.active || dragRef.current.pointerId !== event.pointerId) return;
    scrubToPointer(event.clientY);
  };

  const stopRailDrag = (event) => {
    if (dragRef.current.pointerId !== event.pointerId) return;
    dragRef.current = { active: false, pointerId: null };
    lastScrubbedIndex.current = -1;
  };

  const handleTickKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = Math.min(index + 1, scrollIndexSections.length - 1);
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') nextIndex = Math.max(index - 1, 0);
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = scrollIndexSections.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      jumpToSection(nextIndex);
      railRef.current?.querySelectorAll('button')[nextIndex]?.focus();
    }
  };

  return (
    <aside className="scroll-index" aria-label="Exhibition section index">
      <span className="scroll-index__eyebrow">INDEX</span>

      <nav
        ref={railRef}
        className="scroll-index__rail"
        aria-label="Page sections"
        onPointerDown={handleRailPointerDown}
        onPointerMove={handleRailPointerMove}
        onPointerUp={stopRailDrag}
        onPointerCancel={stopRailDrag}
        onPointerLeave={() => setHoveredIndex(null)}
      >
        <span className="scroll-index__track" aria-hidden="true" />

        {scrollIndexSections.map((section, index) => {
          const isActive = activeIndex === index;
          const isPassed = index < activeIndex;

          return (
            <button
              key={section.id}
              type="button"
              className={`scroll-index__tick${isActive ? ' is-active' : ''}${isPassed ? ' is-passed' : ''}`}
              style={{ '--scroll-index-position': index / (scrollIndexSections.length - 1) }}
              aria-label={`Go to ${section.label}`}
              aria-current={isActive ? 'location' : undefined}
              aria-describedby={hoveredIndex === index ? `scroll-index-label-${index}` : undefined}
              tabIndex={isActive ? 0 : -1}
              onClick={() => jumpToSection(index)}
              onKeyDown={(event) => handleTickKeyDown(event, index)}
              onMouseEnter={() => setHoveredIndex(index)}
              onFocus={() => setHoveredIndex(index)}
              onBlur={() => setHoveredIndex(null)}
            >
              <span className="scroll-index__tick-line" aria-hidden="true" />
              <span
                className="scroll-index__label"
                id={`scroll-index-label-${index}`}
                aria-hidden="true"
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                {section.label}
              </span>
            </button>
          );
        })}
      </nav>

      <span className="scroll-index__count" aria-hidden="true">
        {String(activeIndex + 1).padStart(2, '0')}
        <span> / 06</span>
      </span>
    </aside>
  );
}

/* =========================================
   HERO + SCROLL EXPAND
========================================= */

function Hero() {
  const heroRef = useRef(null);

  const handleExplore = () => {
    const trigger = ScrollTrigger.getById('hero-expand');

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    window.history.replaceState(
      null,
      '',
      '#exhibition'
    );

    if (trigger) {
      window.scrollTo({
        top: trigger.end,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });

      return;
    }

    document
      .getElementById('exhibition')
      ?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
  };

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      '(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
      () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            id: 'hero-expand',
            trigger: heroRef.current,
            start: 'top top',
            end: '+=120%',
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Editorial introduction fades away.
        timeline.to(
          '.hero-copy',
          {
            autoAlpha: 0,
            x: -65,
            ease: 'none',
          },
          0
        );

        // Artwork annotations disappear.
        timeline.to(
          [
            '.hero-counter',
            '.artwork-label',
          ],
          {
            autoAlpha: 0,
            ease: 'none',
          },
          0
        );

        // Artwork frame expands.
        timeline.to(
          '.hero-visual',
          {
            width: '100%',
            height: '100%',
            right: 0,
            top: '50%',
            ease: 'none',
          },
          0
        );

        // Sculpture grows.
        timeline.to(
          '.architectural-sculpture',
          {
            scale: 1.2,
            ease: 'none',
          },
          0
        );

        // Circular guide fades away.
        timeline.to(
          '.artwork-orbit',
          {
            scale: 1.65,
            autoAlpha: 0,
            ease: 'none',
          },
          0
        );

        // Gallery surface changes.
        timeline.to(
          '.artwork-stage',
          {
            backgroundColor: '#e5dfd4',
            ease: 'none',
          },
          0
        );

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      className="hero"
      id="home"
      ref={heroRef}
    >
      <div className="hero-copy">

        <div className="eyebrow">
          <span>01</span>

          <span className="eyebrow-divider" />

          <span>A SPACE FOR LOOKING CLOSER</span>
        </div>

        <h1>
          Space,
          <br />
          in <em>motion.</em>
        </h1>

        <p className="hero-description">
          A place to collect ideas, explore unusual shapes
          and see where a little experimentation leads.
        </p>

        <a
          href="#exhibition"
          className="hero-cta"
          onClick={(event) => {
            event.preventDefault();
            handleExplore();
          }}
        >
          <span>TAKE A LOOK</span>

          <ArrowRight
            size={18}
            strokeWidth={1.5}
          />
        </a>

        <div className="hero-categories">
          <span>OBJECTS</span>
          <span>SPACES</span>
          <span>MOVEMENT</span>
        </div>
      </div>

      <div className="hero-visual">
        <ArchitecturalArtwork />

        <div className="hero-counter">
          <span>01</span>
          <span className="counter-line" />
          <span>04</span>
        </div>
      </div>

      <div className="hero-side-note">
        SOMETHING WORTH A CLOSER LOOK
      </div>
    </section>
  );
}

/* =========================================
   EXHIBITION
========================================= */

function Exhibition() {
  return (
    <section
      className="exhibition-section"
      id="exhibition"
    >
      <AnimatedContent
        className="exhibition-reveal"
        distance={28}
        direction="vertical"
        duration={0.9}
        ease="power3.out"
        initialOpacity={0}
        threshold={0.12}
        stagger={0.14}
        once={true}
      >
        <div className="section-label section-label--editorial">
          <div className="section-label__identity">
            <span className="editorial-number">02</span>
            <span className="editorial-rule" aria-hidden="true" />
            <span className="section-label__name">THE EXHIBITION</span>
          </div>
          <span className="section-label__note">COLLECTION 001 / THREE OBJECT STUDIES</span>
        </div>

        <div className="exhibition-content">
          <h2>
            Studies in
            <br />
            <em>solidity.</em>
          </h2>

          <div className="exhibition-description">
            <p>
              We started with a simple question:
              what can a few solid shapes do?
              These pieces play with weight,
              balance and the spaces in between.
            </p>

            <div className="exhibition-meta">
              <span>FORMAT <strong>THREE DIGITAL STUDIES</strong></span>
              <span>FOCUS <strong>WEIGHT / DEPTH / MOVEMENT</strong></span>
            </div>
          </div>
        </div>

        <div className="exhibition-rule" />
      </AnimatedContent>
    </section>
  );
}


/* =========================================
   COLLECTION
========================================= */

const collectionArtworks = [
  {
    number: '001',
    slug: 'mass',
    cardClass: 'one',
    title: 'MASS',
    displayTitle: 'Counterweight',
    objectType: 'GEOMETRIC ASSEMBLY',
    focus: 'WEIGHT / BALANCE',
    subtitle: 'Blocks held in a careful state of balance.',
    description:
      'A few solid shapes, set against one another. The long beam shifts the balance of the piece, while the open centre keeps it from feeling too heavy.',
    notes: ['Weight', 'Balance', 'Arrangement'],
    Artwork: MassArtwork,
  },
  {
    number: '002',
    slug: 'space',
    cardClass: 'two',
    title: 'SPACE',
    displayTitle: 'The Inner Passage',
    objectType: 'ARCHITECTURAL PORTAL',
    focus: 'DEPTH / PERSPECTIVE',
    subtitle: 'A threshold that draws the eye inward.',
    description:
      'The opening is the point. Nested frames and a short run of steps draw the eye inward, making the space feel deeper than it first appears.',
    notes: ['Opening', 'Depth', 'Perspective'],
    Artwork: SpaceArtwork,
  },
  {
    number: '003',
    slug: 'form',
    cardClass: 'three',
    title: 'FORM',
    displayTitle: 'The Continuous Fold',
    objectType: 'CONTINUOUS RIBBON',
    focus: 'FOLD / MOVEMENT',
    subtitle: 'A single ribbon folding back through itself.',
    description:
      'One broad ribbon folds back on itself, leaving an opening at the centre. Its curves make the piece feel as though it could keep moving.',
    notes: ['Continuity', 'Fold', 'Movement'],
    Artwork: FormArtwork,
  },
];

const alteredStatesArtworks = [
  {
    number: '001',
    slug: 'void',
    collectionId: 'altered-states',
    collectionLabel: 'COLLECTION 002',
    title: 'VOID',
    displayTitle: 'The Hollow Monolith',
    objectType: 'ERODED MINERAL STUDY',
    focus: 'NEGATIVE SPACE / FORM',
    subtitle: 'A carved mass shaped around what is missing.',
    description:
      'An irregular mineral body folds around two connected openings. The rough outer surface and smooth inner passages create a tension between erosion and intention, making absence the central form.',
    notes: ['Negative space', 'Erosion', 'Continuity'],
    Artwork: VoidArtwork,
  },
  {
    number: '002',
    slug: 'pleat',
    collectionId: 'altered-states',
    collectionLabel: 'COLLECTION 002',
    title: 'PLEAT',
    displayTitle: 'The Folded Array',
    objectType: 'FOLDED METAL ARRAY',
    focus: 'PLANES / RHYTHM',
    subtitle: 'Five angled planes open from a single central hinge.',
    description:
      'A compact metal screen opens into a fan of distinct, angled planes. Each rigid facet turns against the next, revealing a rhythm of ridges and shadow. Rather than looping into a single gesture, the structure spreads outward like an architectural surface caught mid-expansion.',
    notes: ['Planes', 'Expansion', 'Rhythm'],
    Artwork: PleatArtwork,
  },
  {
    number: '003',
    slug: 'refract',
    collectionId: 'altered-states',
    collectionLabel: 'COLLECTION 002',
    title: 'REFRACT',
    displayTitle: 'Optical Interference',
    objectType: 'OPTICAL GLASS STUDY',
    focus: 'LIGHT / PERCEPTION',
    subtitle: 'Transparent surfaces that alter what sits behind them.',
    description:
      'Curved optical surfaces cross without settling into a single obvious structure. Light bends along their edges and through their overlapping planes, shifting the space behind the sculpture as the viewing angle changes.',
    notes: ['Refraction', 'Transparency', 'Perception'],
    Artwork: RefractArtwork,
  },
];

/* =========================================
   REACT BITS — SPOTLIGHT CARD
   A restrained, warm pointer-following light for the artwork fields.
========================================= */

function SpotlightCard({ children, className = '', spotlightColor = 'rgba(255, 248, 232, 0.42)' }) {
  const cardRef = useRef(null);

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    card.style.setProperty('--spotlight-x', `${event.clientX - rect.left}px`);
    card.style.setProperty('--spotlight-y', `${event.clientY - rect.top}px`);
    card.style.setProperty('--spotlight-color', spotlightColor);
    card.dataset.spotlightActive = 'true';
  };

  const handlePointerLeave = (event) => {
    if (event.pointerType === 'touch') return;
    if (cardRef.current) cardRef.current.dataset.spotlightActive = 'false';
  };

  return (
    <div
      ref={cardRef}
      className={`spotlight-card ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
    >
      {children}
      <span className="spotlight-card__light" aria-hidden="true" />
    </div>
  );
}

function Collection({ onSelectArtwork }) {
  return (
    <section
      className="collection-section"
      id="collection"
    >
      <AnimatedContent
        className="collection-heading-reveal"
        distance={24}
        duration={0.85}
        ease="power3.out"
        initialOpacity={0}
        threshold={0.12}
        once={true}
      >
        <div className="collection-heading">
          <div>
            <span className="section-kicker section-kicker--editorial">
              <span className="editorial-number">03</span>
              <span className="editorial-rule" aria-hidden="true" />
              <span>SELECTED OBJECTS</span>
            </span>

            <h2>
              Selected <em>forms.</em>
            </h2>
          </div>

          <span className="collection-note">
            THREE OBJECTS / ONE COLLECTION
          </span>
        </div>
      </AnimatedContent>

      <AnimatedContent
        className="collection-grid collection-grid-reveal"
        distance={30}
        duration={0.9}
        ease="power3.out"
        initialOpacity={0}
        threshold={0.12}
        stagger={0.16}
        once={true}
      >
        {collectionArtworks.map((artwork) => {
          const Artwork = artwork.Artwork;

          return (
            <button
              type="button"
              className={`collection-item collection-item-button collection-item--${artwork.slug}`}
              key={artwork.number}
              aria-haspopup="dialog"
              aria-label={`Explore ${artwork.displayTitle}, ${artwork.title} artwork study`}
              onClick={() => onSelectArtwork(artwork)}
            >
              <SpotlightCard
                className={`collection-art collection-art-${artwork.cardClass}`}
                spotlightColor="rgba(255, 248, 232, 0.42)"
              >
                <span className="collection-art-label">{artwork.objectType}</span>
                <Artwork />
              </SpotlightCard>

              <div className="collection-caption">
                <div className="collection-caption-heading">
                  <div className="collection-caption-identity">
                    <span className="collection-title">
                      {artwork.number} <span aria-hidden="true">/</span> {artwork.title}
                    </span>
                    <span className="collection-study-title">
                      {artwork.displayTitle}
                    </span>
                  </div>
                  <span className="collection-caption-focus">
                    {artwork.focus}
                  </span>
                </div>

                <div className="collection-caption-detail">
                  <span className="collection-subtitle">
                    {artwork.subtitle}
                  </span>
                  <span className="collection-open-indicator" aria-hidden="true">
                    <span>Explore study</span>
                    <ArrowUpRight size={17} strokeWidth={1.5} />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </AnimatedContent>
    </section>
  );
}

function AlteredStatesCollection({ onSelectArtwork }) {
  return (
    <section
      className="collection-section altered-states-section"
      id="altered-states"
      aria-labelledby="altered-states-title"
    >
      <AnimatedContent
        className="collection-heading-reveal"
        distance={24}
        duration={0.85}
        ease="power3.out"
        initialOpacity={0}
        threshold={0.12}
        once={true}
      >
        <div className="collection-heading altered-states-heading">
          <div>
            <span className="section-kicker section-kicker--editorial">
              <span className="editorial-number">04</span>
              <span className="editorial-rule" aria-hidden="true" />
              <span>EXPERIMENTAL COLLECTION</span>
            </span>

            <h2 id="altered-states-title">
              Altered <em>states.</em>
            </h2>
          </div>

          <div className="altered-states-heading-note">
            <span className="collection-note">THREE STUDIES / COLLECTION 002</span>
            <p>
              Unfamiliar structures, altered perceptions and imagined material worlds.
            </p>
          </div>
        </div>
      </AnimatedContent>

      <AnimatedContent
        className="altered-states-grid collection-grid-reveal"
        distance={30}
        duration={0.9}
        ease="power3.out"
        initialOpacity={0}
        threshold={0.12}
        stagger={0.16}
        once={true}
      >
        {alteredStatesArtworks.map((artwork) => {
          const Artwork = artwork.Artwork;

          return (
            <button
              type="button"
              className={`collection-item collection-item-button altered-states-item altered-states-item--${artwork.slug}`}
              key={artwork.slug}
              aria-haspopup="dialog"
              aria-label={`Explore ${artwork.displayTitle}, ${artwork.title} artwork study`}
              onClick={() => onSelectArtwork(artwork)}
            >
              <SpotlightCard
                className={`collection-art altered-states-art altered-states-art--${artwork.slug}`}
                spotlightColor="rgba(255, 248, 232, 0.38)"
              >
                <span className="collection-art-label">{artwork.objectType}</span>
                <Artwork />
              </SpotlightCard>

              <div className="collection-caption">
                <div className="collection-caption-heading">
                  <div className="collection-caption-identity">
                    <span className="collection-title">
                      {artwork.number} <span aria-hidden="true">/</span> {artwork.title}
                    </span>
                    <span className="collection-study-title">
                      {artwork.displayTitle}
                    </span>
                  </div>
                  <span className="collection-caption-focus">
                    {artwork.focus}
                  </span>
                </div>

                <div className="collection-caption-detail">
                  <span className="collection-subtitle">
                    {artwork.subtitle}
                  </span>
                  <span className="collection-open-indicator" aria-hidden="true">
                    <span>Explore study</span>
                    <ArrowUpRight size={17} strokeWidth={1.5} />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </AnimatedContent>
    </section>
  );
}



/* =========================================
   EDITORIAL ARTWORK VIEWER
========================================= */

function ArtworkViewer({ artwork, onClose, onNavigate }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const informationRef = useRef(null);
  const isOpen = Boolean(artwork);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    const pageContent = document.querySelector('.gallery-shell');
    const previousInert = pageContent?.inert ?? false;
    const previousAriaHidden = pageContent?.getAttribute('aria-hidden');

    // Lock the page behind the modal and keep it out of the accessibility tree.
    document.body.style.overflow = 'hidden';
    if (pageContent) {
      pageContent.inert = true;
      pageContent.setAttribute('aria-hidden', 'true');
    }

    closeButtonRef.current?.focus({ preventScroll: true });

    const getFocusableElements = () => {
      if (!dialogRef.current) return [];

      const selector = [
        'a[href]',
        'area[href]',
        'button:not([disabled])',
        'input:not([disabled])',
        'select:not([disabled])',
        'textarea:not([disabled])',
        '[contenteditable="true"]',
        '[tabindex]:not([tabindex="-1"])',
      ].join(',');

      return Array.from(dialogRef.current.querySelectorAll(selector)).filter(
        (element) => element.getClientRects().length > 0 &&
          element.getAttribute('aria-hidden') !== 'true'
      );
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = getFocusableElements();
      if (focusable.length === 0) {
        event.preventDefault();
        dialogRef.current?.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const focusIsInside = dialogRef.current?.contains(document.activeElement);

      if (!focusIsInside) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      if (pageContent) {
        pageContent.inert = previousInert;
        if (previousAriaHidden === null) {
          pageContent.removeAttribute('aria-hidden');
        } else {
          pageContent.setAttribute('aria-hidden', previousAriaHidden);
        }
      }

      document.removeEventListener('keydown', handleKeyDown);

      // Return focus to the artwork card that opened the dialog.
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [isOpen, onClose]);

  // Each study starts at the top of its information panel when navigating.
const artworkSlug = artwork?.slug;

useLayoutEffect(() => {
  if (artworkSlug && informationRef.current) {
    informationRef.current.scrollTop = 0;
  }
}, [artworkSlug]);

  if (!artwork) return null;

  const Artwork = artwork.Artwork;
  const viewerCollection = artwork.collectionId === 'altered-states'
    ? alteredStatesArtworks
    : collectionArtworks;
  const activeIndex = viewerCollection.findIndex((item) => item.slug === artwork.slug);
  const safeIndex = activeIndex < 0 ? 0 : activeIndex;
  const previousArtwork = viewerCollection[(safeIndex - 1 + viewerCollection.length) % viewerCollection.length];
  const nextArtwork = viewerCollection[(safeIndex + 1) % viewerCollection.length];
  const collectionCount = String(viewerCollection.length).padStart(3, '0');

  return (
    <div
      className="artwork-viewer"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        ref={dialogRef}
        className="artwork-viewer__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="artwork-viewer-title"
        tabIndex={-1}
      >
          <button
            ref={closeButtonRef}
            type="button"
            className="artwork-viewer__close"
            onClick={onClose}
            aria-label="Close artwork viewer"
          >
            <X size={21} strokeWidth={1.5} />
          </button>
        {/* Artwork */}
        <div key={`visual-${artwork.slug}`} className={`artwork-viewer__visual artwork-viewer__visual--${artwork.slug}`}>
          <div className="artwork-viewer__art">
            <Artwork />
          </div>
        </div>

        {/* Artwork information */}
        <div ref={informationRef} className="artwork-viewer__information">



          <div className="artwork-viewer__content">
            <div key={`copy-${artwork.slug}`} className="artwork-viewer__study-copy">
              <div className="artwork-viewer__eyebrow">
                <span>{artwork.collectionLabel || 'COLLECTION 001'}</span>
                <span>{artwork.collectionId === 'altered-states' ? 'EXPERIMENTAL STUDY' : 'AN OBJECT STUDY'}</span>
              </div>

              <span className="artwork-viewer__classification">
                {artwork.objectType} <span aria-hidden="true">/</span> {artwork.focus}
              </span>

              <h2
                id="artwork-viewer-title"
                className="artwork-viewer__title"
              >
                {artwork.displayTitle}
                <span>.</span>
              </h2>

              <div className="artwork-viewer__rule" />

              <p className="artwork-viewer__description">
                {artwork.description}
              </p>

              <div className="artwork-viewer__notes">
                <span className="artwork-viewer__notes-label">
                  A few things to notice
                </span>

                <div className="artwork-viewer__notes-list">
                  {artwork.notes.map((note) => (
                    <span key={note}>{note}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="artwork-viewer__footer">
              <button
                type="button"
                onClick={onClose}
                className="artwork-viewer__back"
              >
                <ArrowLeft size={17} strokeWidth={1.5} />
                <span>Back to the collection</span>
              </button>

              <div className="artwork-viewer__study-navigation" role="group" aria-label="Browse artwork studies">
                <button
                  type="button"
                  className="artwork-viewer__study-arrow"
                  onClick={() => onNavigate(previousArtwork)}
                  aria-label={`Previous study: ${previousArtwork.displayTitle}`}
                  title={`Previous: ${previousArtwork.displayTitle}`}
                >
                  <ArrowLeft size={17} strokeWidth={1.5} />
                </button>
                <span className="artwork-viewer__study-count" aria-live="polite">
                  {artwork.number} / {collectionCount}
                </span>
                <button
                  type="button"
                  className="artwork-viewer__study-arrow"
                  onClick={() => onNavigate(nextArtwork)}
                  aria-label={`Next study: ${nextArtwork.displayTitle}`}
                  title={`Next: ${nextArtwork.displayTitle}`}
                >
                  <ArrowRight size={17} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}



/* =========================================
   ABOUT
========================================= */

function About() {
  return (
    <section
      className="about-section"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="about-reveal">
        <span className="section-kicker section-kicker--editorial">
          <span className="editorial-number">05</span>
          <span className="editorial-rule" aria-hidden="true" />
          <span>WHY WE MADE THIS</span>
        </span>

        <AnimatedContent
          className="about-reveal__heading"
          direction="horizontal"
          reverse={true}
          distance={46}
          duration={1.05}
          ease="power3.out"
          initialOpacity={0}
          threshold={0.14}
          once={true}
        >
          <h2 id="about-title">
            <span className="about-heading-line">Some ideas deserve</span>
            <br />
            <span className="about-heading-line">a closer <em>look.</em></span>
          </h2>
        </AnimatedContent>

        <AnimatedContent
          className="about-reveal__copy"
          direction="horizontal"
          distance={46}
          duration={1.05}
          ease="power3.out"
          initialOpacity={0}
          delay={0.12}
          threshold={0.14}
          once={true}
        >
          <p>
            Motion Deck is a space for visual experiments — a place to follow
            an idea, test its shape and see where it leads. Some studies resolve
            neatly. Others open up something unexpected. Both are worth following.
          </p>
        </AnimatedContent>

        <AnimatedContent
          className="about-reveal__signature"
          direction="vertical"
          distance={16}
          duration={0.85}
          ease="power3.out"
          initialOpacity={0}
          delay={0.18}
          threshold={0.1}
          once={true}
        >
        <div className="about-signature" role="group" aria-label="Our approach: observe, experiment, discover">
          <div className="about-signature__header">
            <span>THE MOTION DECK APPROACH</span>
            <span>THREE SMALL MOVES <i>·</i> ONE OPEN END</span>
          </div>

          <div className="about-signature__diagram" aria-hidden="true">
            <svg viewBox="0 0 1200 150" preserveAspectRatio="none">
              <path
                className="about-signature__path"
                d="M 36 82 C 150 82, 166 28, 278 28 S 424 128, 564 98 S 756 38, 866 70 S 1036 112, 1164 62"
              />
              <path
                className="about-signature__path about-signature__path--echo"
                d="M 36 94 C 150 94, 166 40, 278 40 S 424 140, 564 110 S 756 50, 866 82 S 1036 124, 1164 74"
              />
              <circle className="about-signature__node" cx="36" cy="82" r="7" />
              <circle className="about-signature__node" cx="564" cy="98" r="7" />
              <circle className="about-signature__node" cx="1164" cy="62" r="7" />
            </svg>
          </div>

          <div className="about-signature__steps">
            <div className="about-signature__step">
              <span className="about-signature__number">01</span>
              <h3>Observe</h3>
              <p>Start with a detail worth noticing.</p>
            </div>
            <div className="about-signature__step">
              <span className="about-signature__number">02</span>
              <h3>Experiment</h3>
              <p>Shift the shape. Question the obvious.</p>
            </div>
            <div className="about-signature__step">
              <span className="about-signature__number">03</span>
              <h3>Discover</h3>
              <p>Follow the idea somewhere new.</p>
            </div>
          </div>
        </div>
        </AnimatedContent>
      </div>
    </section>
  );
}

/* =========================================
   CLOSING NOTE
========================================= */

function ClosingNote() {
  return (
    <section className="closing-section" id="closing-note" aria-labelledby="closing-title">
      <div className="closing-section__reveal">
        <div className="closing-section__marker">
          <span className="editorial-number">06</span>
          <span className="editorial-rule" aria-hidden="true" />
          <span>A FINAL NOTE</span>
        </div>

        <div className="closing-section__content">
          <AnimatedContent
            className="closing-section__heading-reveal"
            direction="horizontal"
            reverse={true}
            distance={46}
            duration={1.05}
            ease="power3.out"
            initialOpacity={0}
            threshold={0.14}
            once={true}
          >
            <h2 id="closing-title">
              Good ideas rarely stay <em>still.</em>
            </h2>
          </AnimatedContent>

          <AnimatedContent
            className="closing-section__aside-reveal"
            direction="horizontal"
            distance={46}
            duration={1.05}
            ease="power3.out"
            initialOpacity={0}
            delay={0.12}
            threshold={0.14}
            once={true}
          >
            <div className="closing-section__aside">
              <p>
                Keep looking. Keep experimenting. There's always
                another form to discover.
              </p>

              <a className="closing-section__return" href="#home">
                <span>RETURN TO THE BEGINNING</span>
                <ArrowUpRight size={17} strokeWidth={1.5} />
              </a>
            </div>
          </AnimatedContent>
        </div>

        <div className="closing-section__baseline">
          <span>END OF THE EXHIBITION</span>
          <span>ALWAYS IN PROGRESS</span>
        </div>
      </div>
    </section>
  );
}


/* =========================================
   FOOTER
========================================= */


function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <a href="#home" className="footer-brand">
        MOTION DECK.
      </a>

      <nav className="site-footer__legal" aria-label="Legal and contact links">
        <a href="/privacy">PRIVACY</a>
        <a href="/terms">TERMS OF USE</a>
        <a href="mailto:motiondeck.contact@gmail.com">CONTACT</a>
      </nav>

      <span>MADE WITH CURIOSITY.</span>
    </footer>
  );
}


/* =========================================
   MAIN APPLICATION
========================================= */

function App() {
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  const closeArtwork = useCallback(() => {
    setSelectedArtwork(null);
  }, []);

  const navigateArtwork = useCallback((nextArtwork) => {
    setSelectedArtwork(nextArtwork);
  }, []);

  return (
    <>
      {/* Extremely subtle gallery texture */}
      <Noise
        fixed={true}
        opacity={0.035}
        size={1}
        fps={8}
        blendMode="soft-light"
        contrast={0.2}
        colored={false}
        dust={0}
        scratches={0}
        scanlines={0}
        flicker={0}
        zIndex={40}
        className="gallery-noise"
      />

      <main className="gallery-shell">
        <Navigation />

        <Hero />

        <Exhibition />

        <Collection
          onSelectArtwork={setSelectedArtwork}
        />

        <AlteredStatesCollection
          onSelectArtwork={setSelectedArtwork}
        />

        <About />

        <ClosingNote />

        <Footer />
      </main>

      {/* Desktop-only exhibition index; mounted outside the clipped gallery shell. */}
      {!selectedArtwork && <ScrollIndex />}

      {/* Kept outside gallery-shell to avoid clipping */}
      <ArtworkViewer
        artwork={selectedArtwork}
        onClose={closeArtwork}
        onNavigate={navigateArtwork}
      />
    </>
  );
}

export default App;

