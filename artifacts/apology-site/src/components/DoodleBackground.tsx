export function DoodleBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      <svg
        width="100%"
        height="100%"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
      >
        {/* Top-left cluster */}
        {/* Heart — vivid red */}
        <path
          d="M60,55 C60,50 53,44 47,50 C41,44 34,50 34,55 C34,62 47,72 47,72 C47,72 60,62 60,55 Z"
          fill="none"
          stroke="#F22E3E"
          strokeOpacity="0.22"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Small star — brick */}
        <path
          d="M110,30 L113,40 L123,40 L115,47 L118,57 L110,50 L102,57 L105,47 L97,40 L107,40 Z"
          fill="none"
          stroke="#733832"
          strokeOpacity="0.18"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Squiggle — peach */}
        <path
          d="M20,110 C30,100 40,120 50,110 C60,100 70,120 80,110"
          fill="none"
          stroke="#F29580"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Tiny dots — mauve */}
        <circle cx="140" cy="80" r="3" fill="#A67280" fillOpacity="0.3" />
        <circle cx="150" cy="92" r="2" fill="#F22E3E" fillOpacity="0.2" />
        <circle cx="130" cy="95" r="2.5" fill="#F2B4AE" fillOpacity="0.5" />

        {/* Top-right cluster */}
        {/* Arrow — brick */}
        <path
          d="M1100,40 L1150,40 M1138,28 L1152,42 L1138,55"
          fill="none"
          stroke="#733832"
          strokeOpacity="0.2"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Flower — vivid red */}
        <circle cx="1220" cy="70" r="6" fill="none" stroke="#F22E3E" strokeOpacity="0.22" strokeWidth="1.5" />
        <ellipse cx="1220" cy="58" rx="4" ry="7" fill="none" stroke="#F22E3E" strokeOpacity="0.18" strokeWidth="1.5" />
        <ellipse cx="1220" cy="82" rx="4" ry="7" fill="none" stroke="#F22E3E" strokeOpacity="0.18" strokeWidth="1.5" />
        <ellipse cx="1208" cy="70" rx="7" ry="4" fill="none" stroke="#F22E3E" strokeOpacity="0.18" strokeWidth="1.5" />
        <ellipse cx="1232" cy="70" rx="7" ry="4" fill="none" stroke="#F22E3E" strokeOpacity="0.18" strokeWidth="1.5" />
        {/* Sparkle — peach */}
        <path
          d="M1180,30 L1183,40 L1193,43 L1183,46 L1180,56 L1177,46 L1167,43 L1177,40 Z"
          fill="none"
          stroke="#F29580"
          strokeOpacity="0.4"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Mid-left */}
        {/* Spiral — mauve */}
        <path
          d="M40,320 C40,310 50,305 55,310 C60,315 58,325 52,328 C46,331 38,328 36,322 C34,316 38,307 46,303 C54,299 65,304 68,313"
          fill="none"
          stroke="#A67280"
          strokeOpacity="0.3"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Exclamation — vivid red */}
        <line x1="20" y1="380" x2="20" y2="410" stroke="#F22E3E" strokeOpacity="0.25" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="20" cy="422" r="2.5" fill="#F22E3E" fillOpacity="0.25" />
        <line x1="35" y1="390" x2="35" y2="415" stroke="#F22E3E" strokeOpacity="0.18" strokeWidth="2" strokeLinecap="round" />
        <circle cx="35" cy="424" r="2" fill="#F22E3E" fillOpacity="0.18" />

        {/* Mid-right */}
        {/* Wavy line — peach */}
        <path
          d="M1150,300 C1160,290 1170,310 1180,300 C1190,290 1200,310 1210,300 C1220,290 1230,310 1240,300"
          fill="none"
          stroke="#F29580"
          strokeOpacity="0.38"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Small heart — vivid red */}
        <path
          d="M1230,360 C1230,355 1224,350 1219,354 C1214,350 1208,355 1208,360 C1208,366 1219,374 1219,374 C1219,374 1230,366 1230,360 Z"
          fill="#F22E3E"
          fillOpacity="0.15"
          stroke="#F22E3E"
          strokeOpacity="0.3"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="1200" cy="340" r="3" fill="#F2B4AE" fillOpacity="0.6" />
        <circle cx="1245" cy="350" r="2" fill="#A67280" fillOpacity="0.3" />

        {/* Bottom-left cluster */}
        {/* Star — brick */}
        <path
          d="M50,650 L53,660 L63,660 L55,667 L58,677 L50,670 L42,677 L45,667 L37,660 L47,660 Z"
          fill="none"
          stroke="#733832"
          strokeOpacity="0.22"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Loopy scribble — mauve */}
        <path
          d="M20,720 C40,700 60,740 40,750 C20,760 10,740 30,730 C50,720 70,750 55,760"
          fill="none"
          stroke="#A67280"
          strokeOpacity="0.28"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Plus — peach */}
        <line x1="100" y1="690" x2="100" y2="714" stroke="#F29580" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
        <line x1="88" y1="702" x2="112" y2="702" stroke="#F29580" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />

        {/* Bottom-right cluster */}
        {/* Big flower — vivid red */}
        <circle cx="1210" cy="720" r="8" fill="none" stroke="#F22E3E" strokeOpacity="0.25" strokeWidth="2" />
        <ellipse cx="1210" cy="704" rx="5" ry="9" fill="none" stroke="#F22E3E" strokeOpacity="0.18" strokeWidth="1.5" />
        <ellipse cx="1210" cy="736" rx="5" ry="9" fill="none" stroke="#F22E3E" strokeOpacity="0.18" strokeWidth="1.5" />
        <ellipse cx="1194" cy="720" rx="9" ry="5" fill="none" stroke="#F22E3E" strokeOpacity="0.18" strokeWidth="1.5" />
        <ellipse cx="1226" cy="720" rx="9" ry="5" fill="none" stroke="#F22E3E" strokeOpacity="0.18" strokeWidth="1.5" />
        <ellipse cx="1198" cy="708" rx="5" ry="9" fill="none" stroke="#F29580" strokeOpacity="0.2" strokeWidth="1.5" transform="rotate(-45 1198 708)" />
        <ellipse cx="1222" cy="708" rx="5" ry="9" fill="none" stroke="#F29580" strokeOpacity="0.2" strokeWidth="1.5" transform="rotate(45 1222 708)" />
        <ellipse cx="1198" cy="732" rx="5" ry="9" fill="none" stroke="#F29580" strokeOpacity="0.2" strokeWidth="1.5" transform="rotate(45 1198 732)" />
        <ellipse cx="1222" cy="732" rx="5" ry="9" fill="none" stroke="#F29580" strokeOpacity="0.2" strokeWidth="1.5" transform="rotate(-45 1222 732)" />

        {/* Scattered filled hearts */}
        <path
          d="M600,80 C600,77 596,74 593,77 C590,74 586,77 586,80 C586,84 593,89 593,89 C593,89 600,84 600,80 Z"
          fill="#F22E3E"
          fillOpacity="0.2"
          stroke="#F22E3E"
          strokeOpacity="0.3"
          strokeWidth="1"
        />
        <path
          d="M750,150 C750,146 745,142 741,146 C737,142 732,146 732,150 C732,155 741,162 741,162 C741,162 750,155 750,150 Z"
          fill="none"
          stroke="#A67280"
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />

        {/* Center-left */}
        <path
          d="M80,500 C90,490 100,510 90,515 C80,520 70,510 80,505"
          fill="none"
          stroke="#F29580"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="60" cy="540" r="4" fill="none" stroke="#733832" strokeOpacity="0.2" strokeWidth="1.5" />
        <circle cx="60" cy="540" r="1.5" fill="#733832" fillOpacity="0.2" />

        {/* Center-right */}
        <path
          d="M1180,500 L1200,480 M1200,480 L1220,500 M1200,480 L1200,510"
          fill="none"
          stroke="#F22E3E"
          strokeOpacity="0.22"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="1240" cy="540" r="4" fill="none" stroke="#F29580" strokeOpacity="0.4" strokeWidth="1.5" />
        <circle cx="1240" cy="540" r="1.5" fill="#F29580" fillOpacity="0.4" />

        {/* Dot trail across top — alternating palette */}
        <circle cx="300" cy="25" r="2" fill="#F22E3E" fillOpacity="0.2" />
        <circle cx="340" cy="18" r="1.5" fill="#F2B4AE" fillOpacity="0.5" />
        <circle cx="380" cy="28" r="2.5" fill="#A67280" fillOpacity="0.22" />
        <circle cx="420" cy="15" r="1.5" fill="#F29580" fillOpacity="0.35" />
        <circle cx="460" cy="30" r="2" fill="#F22E3E" fillOpacity="0.18" />
        <circle cx="500" cy="20" r="1.5" fill="#F2B4AE" fillOpacity="0.5" />
        <circle cx="540" cy="35" r="2" fill="#733832" fillOpacity="0.15" />
        <circle cx="580" cy="22" r="1.5" fill="#F29580" fillOpacity="0.3" />
        <circle cx="620" cy="28" r="2" fill="#F22E3E" fillOpacity="0.2" />
        <circle cx="660" cy="16" r="2.5" fill="#F2B4AE" fillOpacity="0.5" />
        <circle cx="700" cy="32" r="1.5" fill="#A67280" fillOpacity="0.25" />
        <circle cx="740" cy="20" r="2" fill="#F22E3E" fillOpacity="0.18" />
        <circle cx="800" cy="25" r="1.5" fill="#F29580" fillOpacity="0.3" />
        <circle cx="860" cy="18" r="2" fill="#F2B4AE" fillOpacity="0.5" />
        <circle cx="920" cy="30" r="2.5" fill="#F22E3E" fillOpacity="0.2" />
        <circle cx="980" cy="22" r="1.5" fill="#733832" fillOpacity="0.15" />

        {/* Dot trail across bottom */}
        <circle cx="300" cy="775" r="2" fill="#F22E3E" fillOpacity="0.2" />
        <circle cx="360" cy="782" r="1.5" fill="#F2B4AE" fillOpacity="0.5" />
        <circle cx="420" cy="770" r="2.5" fill="#A67280" fillOpacity="0.22" />
        <circle cx="480" cy="785" r="1.5" fill="#F29580" fillOpacity="0.35" />
        <circle cx="540" cy="772" r="2" fill="#F22E3E" fillOpacity="0.18" />
        <circle cx="600" cy="778" r="1.5" fill="#F2B4AE" fillOpacity="0.5" />
        <circle cx="660" cy="768" r="2" fill="#733832" fillOpacity="0.15" />
        <circle cx="720" cy="780" r="2.5" fill="#F22E3E" fillOpacity="0.2" />
        <circle cx="780" cy="772" r="1.5" fill="#A67280" fillOpacity="0.25" />
        <circle cx="840" cy="785" r="2" fill="#F29580" fillOpacity="0.3" />
        <circle cx="900" cy="770" r="1.5" fill="#F2B4AE" fillOpacity="0.5" />
        <circle cx="960" cy="780" r="2" fill="#F22E3E" fillOpacity="0.18" />
        <circle cx="1020" cy="775" r="2.5" fill="#733832" fillOpacity="0.15" />
        <circle cx="1080" cy="768" r="1.5" fill="#F29580" fillOpacity="0.3" />

        {/* Filled star center-top — peach */}
        <path
          d="M640,60 L642,67 L649,67 L643,72 L645,79 L640,75 L635,79 L637,72 L631,67 L638,67 Z"
          fill="#F29580"
          fillOpacity="0.4"
        />

        {/* Zigzag line bottom-center — blush */}
        <path
          d="M500,760 L520,748 L540,760 L560,748 L580,760 L600,748 L620,760 L640,748 L660,760 L680,748 L700,760"
          fill="none"
          stroke="#F2B4AE"
          strokeOpacity="0.6"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Curly arrow — brick */}
        <path
          d="M25,580 C35,575 30,565 20,568"
          fill="none"
          stroke="#733832"
          strokeOpacity="0.2"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M20,568 L26,563 M20,568 L15,574"
          fill="none"
          stroke="#733832"
          strokeOpacity="0.2"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
