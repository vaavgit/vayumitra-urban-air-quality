"use client";

import type { ReactNode } from "react";

export interface LandmarkSpec {
  id: string;
  cityLabel: string;
  monumentName: string;
  tagline: string;
  renderIconPaths: () => ReactNode;
  renderBackdropPaths: () => ReactNode;
}

const P = {
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const BG_P = {
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
};

/**
 * Dual-resolution Indian architectural landmark illustrations:
 * - renderIconPaths (160x112): crisp BookMyShow-style selector icons
 * - renderBackdropPaths (320x280): monumental fine-line architectural elevations
 *   with tiered masonry coursing, soffit ribs, columns, cornices, and subtle fill wash.
 */
export const CITY_LANDMARKS: Record<string, LandmarkSpec> = {
  Delhi: {
    id: "Delhi",
    cityLabel: "Delhi",
    monumentName: "India Gate",
    tagline: "Kartavya Path Archway",
    renderIconPaths: () => (
      <g {...P}>
        <path d="M16 98 H144 M24 98 V91 H136 V98" />
        <path d="M36 91 V38 H124 V91" />
        <path d="M32 38 H128 M38 31 H122 V38 M44 24 H116 V31 M54 18 H106 V24" />
        <path d="M64 18 C69 11, 91 11, 96 18" />
        <path d="M62 91 V58 A18 18 0 0 1 98 58 V91" />
        <path d="M68 91 V60 A12 12 0 0 1 92 60 V91" strokeOpacity="0.45" />
        <path d="M47 46 V82 M113 46 V82 M47 31 V38 M113 31 V38" strokeOpacity="0.6" />
        <circle cx="47" cy="54" r="2.8" strokeOpacity="0.6" />
        <circle cx="113" cy="54" r="2.8" strokeOpacity="0.6" />
      </g>
    ),
    renderBackdropPaths: () => (
      <g {...BG_P}>
        {/* Faint stone mass silhouette */}
        <path
          d="M84 268 V84 H68 V74 H80 V62 H92 V50 H108 V38 H134 C142 26, 178 26, 186 38 H212 V50 H228 V62 H240 V74 H252 V84 H236 V268 H196 V168 A36 36 0 0 0 124 168 V268 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        {/* Stepped base & horizon */}
        <path d="M18 268 H302 M56 268 V256 H264 V268 M72 256 V244 H248 V256" />
        {/* Main monument body */}
        <path d="M84 244 V84 H236 V244" />
        {/* Tiered sandstone cornices & saucer dome */}
        <path d="M72 84 H248 V75 H72 Z M80 75 V63 H240 V75 M92 63 V51 H228 V63 M108 51 V39 H212 V51" />
        <path d="M132 39 C140 24, 180 24, 188 39" />
        <path d="M126 39 H194 M138 33 H182" strokeOpacity="0.55" />
        {/* Dentil cornice details */}
        <path d="M82 70 H238 M96 57 H224 M112 45 H208" strokeOpacity="0.45" />
        {/* Grand central triumphal arch + recessed vault ribs */}
        <path d="M124 244 V166 A36 36 0 0 1 196 166 V244" />
        <path d="M133 244 V168 A27 27 0 0 1 187 168 V244" strokeOpacity="0.55" />
        <path d="M141 244 V170 A19 19 0 0 1 179 170 V244" strokeOpacity="0.32" />
        {/* Subtle stone coursing inside piers */}
        <path d="M84 114 H236 M84 136 H124 M196 136 H236 M84 168 H124 M196 168 H236 M84 202 H124 M196 202 H236" strokeOpacity="0.28" />
        {/* Side carved medallions & recessed vertical bays */}
        <path d="M98 96 V228 M112 96 V228 M208 96 V228 M222 96 V228" strokeOpacity="0.45" />
        <circle cx="105" cy="122" r="5" strokeOpacity="0.55" />
        <circle cx="215" cy="122" r="5" strokeOpacity="0.55" />
        {/* Side miniature arches */}
        <path d="M99 228 V192 A6 6 0 0 1 111 192 V228 M209 228 V192 A6 6 0 0 1 221 192 V228" strokeOpacity="0.5" />
        {/* Kartavya Path perspective avenue lines */}
        <path d="M124 268 L142 215 M196 268 L178 215" strokeOpacity="0.25" />
      </g>
    ),
  },
  Mumbai: {
    id: "Mumbai",
    cityLabel: "Mumbai",
    monumentName: "Gateway of India",
    tagline: "Apollo Bunder Waterfront",
    renderIconPaths: () => (
      <g {...P}>
        <path d="M12 96 H148 M20 102 H54 M66 102 H102 M114 102 H140" strokeOpacity="0.5" />
        <path d="M22 96 V50 H138 V96" />
        <path d="M62 96 V63 A18 18 0 0 1 98 63 V96" />
        <path d="M32 96 V72 A9 9 0 0 1 50 72 V96 M110 96 V72 A9 9 0 0 1 128 72 V96" />
        <path d="M18 50 L26 37 L34 50 M126 50 L134 37 L142 50" />
        <path d="M48 50 V31 H112 V50 M44 31 H116" />
        <path d="M64 31 C68 12, 92 12, 96 31 M80 12 V6" />
        <path d="M47 31 C50 18, 60 18, 63 31 M97 31 C100 18, 110 18, 113 31" strokeOpacity="0.7" />
      </g>
    ),
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M36 254 V120 H98 V74 H222 V120 H284 V254 H196 V176 A36 36 0 0 0 124 176 V254 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        <path d="M14 254 H306 M40 264 H116 M140 264 H196 M220 264 H284" strokeOpacity="0.45" />
        <path d="M36 254 V118 H284 V254" />
        {/* Central triumphal arch + twin side arches */}
        <path d="M124 254 V174 A36 36 0 0 1 196 174 V254" />
        <path d="M132 254 V176 A28 28 0 0 1 188 176 V254" strokeOpacity="0.45" />
        <path d="M58 254 V192 A18 18 0 0 1 94 192 V254 M226 254 V192 A18 18 0 0 1 262 192 V254" />
        {/* Side octagonal turrets */}
        <path d="M36 118 V86 H56 V118 M264 118 V86 H284 V118" />
        <path d="M34 86 L46 62 L58 86 M262 86 L274 62 L286 86 M46 62 V52 M274 62 V52" />
        {/* Raised Indo-Saracenic upper gallery & onion domes */}
        <path d="M98 118 V74 H222 V118 M92 74 H228 M92 84 H228" />
        <path d="M130 74 C138 36, 182 36, 190 74 M160 36 V20" />
        <path d="M98 74 C103 48, 121 48, 126 74 M112 48 V38" strokeOpacity="0.75" />
        <path d="M194 74 C199 48, 217 48, 222 74 M208 48 V38" strokeOpacity="0.75" />
        {/* Bracket chhajja & jali bays */}
        <path d="M36 144 H284 M118 92 V110 M138 92 V110 M160 92 V110 M182 92 V110 M202 92 V110" strokeOpacity="0.42" />
      </g>
    ),
  },
  Bengaluru: {
    id: "Bengaluru",
    cityLabel: "Bengaluru",
    monumentName: "Vidhana Soudha",
    tagline: "Cubbon Park Civic Facade",
    renderIconPaths: () => (
      <g {...P}>
        <path d="M10 98 H150 M18 98 V92 H142 V98" />
        <path d="M20 92 V56 H140 V92 M44 56 V40 H116 V56" />
        <path d="M61 40 C64 17, 96 17, 99 40 M80 17 V9" />
        <path d="M45 40 C48 28, 56 28, 59 40 M101 40 C104 28, 112 28, 115 40" strokeOpacity="0.75" />
        <path d="M22 56 C25 44, 33 44, 36 56 M124 56 C127 44, 135 44, 138 56" strokeOpacity="0.75" />
        <path d="M58 92 V64 M69 92 V64 M80 92 V64 M91 92 V64 M102 92 V64" />
      </g>
    ),
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M28 262 V146 H86 V106 H234 V146 H292 V262 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        <path d="M14 262 H306 M28 262 V248 H292 V262" />
        <path d="M28 248 V146 H292 V248 M86 146 V106 H234 V146" />
        {/* Grand central Neo-Dravidian dome + flanking corner chhatris */}
        <path d="M126 106 C132 54, 188 54, 194 106 M160 54 V34" />
        <path d="M138 106 C142 74, 178 74, 182 106" strokeOpacity="0.45" />
        <path d="M90 106 C95 76, 115 76, 120 106 M105 76 V66" strokeOpacity="0.75" />
        <path d="M200 106 C205 76, 225 76, 230 106 M215 76 V66" strokeOpacity="0.75" />
        <path d="M36 146 C42 114, 62 114, 68 146 M252 146 C258 114, 278 114, 284 146" strokeOpacity="0.75" />
        {/* Grand colonnade staircase portico */}
        <path d="M110 248 V164 M126 248 V164 M142 248 V164 M160 248 V164 M178 248 V164 M194 248 V164 M210 248 V164" />
        <path d="M104 164 H216 M108 146 L160 120 L212 146" />
        <path d="M46 172 V224 M64 172 V224 M82 172 V224 M238 172 V224 M256 172 V224 M274 172 V224" strokeOpacity="0.45" />
        <path d="M28 198 H104 M216 198 H292" strokeOpacity="0.32" />
      </g>
    ),
  },
  Hyderabad: {
    id: "Hyderabad",
    cityLabel: "Hyderabad",
    monumentName: "Charminar",
    tagline: "Old City Four Minarets",
    renderIconPaths: () => (
      <g {...P}>
        <path d="M18 98 H142 M28 98 V50 H132 V98" />
        <path d="M58 98 V69 Q80 47 102 69 V98" />
        <path d="M28 50 V22 M40 50 V22 M120 50 V22 M132 50 V22" />
        <path d="M26 22 C29 11, 39 11, 42 22 M118 22 C121 11, 131 11, 134 22" />
        <path d="M34 11 V6 M126 11 V6 M40 50 V40 H120 V50" />
      </g>
    ),
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M64 264 V134 H88 V264 Z M232 264 V134 H256 V264 Z M88 264 V134 H232 V264 H196 V186 Q160 144 124 186 V264 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        <path d="M24 264 H296 M56 264 V134 H264 V264" />
        {/* Four iconic octagonal minarets with tiered balconies & bulbous domes */}
        <path d="M56 134 V46 M82 134 V46 M238 134 V46 M264 134 V46" />
        <path d="M52 94 H86 M52 68 H86 M234 94 H268 M234 68 H268" />
        <path d="M52 46 C58 26, 80 26, 86 46 M234 46 C240 26, 262 26, 268 46" />
        <path d="M69 26 V15 M251 26 V15" />
        {/* Central pointed Indo-Islamic arch */}
        <path d="M122 264 V186 Q160 140 198 186 V264" />
        <path d="M132 264 V192 Q160 154 188 192 V264" strokeOpacity="0.5" />
        {/* Double upper arcade gallery */}
        <path d="M82 134 V98 H238 V134 M82 116 H238" />
        <path d="M100 134 V120 M118 134 V120 M136 134 V120 M154 134 V120 M166 134 V120 M184 134 V120 M202 134 V120 M220 134 V120" strokeOpacity="0.55" />
        <path d="M98 182 H112 M208 182 H222 M98 214 H112 M208 214 H222" strokeOpacity="0.4" />
      </g>
    ),
  },
  Kolkata: {
    id: "Kolkata",
    cityLabel: "Kolkata",
    monumentName: "Victoria Memorial",
    tagline: "Maidan Marble Pavilion",
    renderIconPaths: () => (
      <g {...P}>
        <path d="M10 98 H150 M18 98 V64 H142 V98" />
        <path d="M50 64 V46 H110 V64 M57 46 C62 18, 98 18, 103 46 M80 18 V9" />
        <path d="M27 64 C30 50, 40 50, 43 64 M117 64 C120 50, 130 50, 133 64" />
        <path d="M62 98 V73 H98 V98 M60 73 L80 60 L100 73" />
      </g>
    ),
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M28 262 V170 H102 V120 H218 V170 H292 V262 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        <path d="M12 262 H308 M28 262 V170 H292 V262" />
        <path d="M102 170 V120 H218 V170" />
        <path d="M112 120 C122 58, 198 58, 208 120 M160 58 V34 M152 44 L168 40" />
        <path d="M52 170 C58 138, 78 138, 84 170 M236 170 C242 138, 262 138, 268 170" />
        <path d="M122 262 V196 H198 V262 M116 196 L160 166 L204 196" />
        <path d="M142 262 V214 H178 V262 M44 192 V236 M64 192 V236 M84 192 V236 M236 192 V236 M256 192 V236 M276 192 V236" strokeOpacity="0.5" />
      </g>
    ),
  },
  Lucknow: {
    id: "Lucknow",
    cityLabel: "Lucknow",
    monumentName: "Rumi Darwaza",
    tagline: "Awadhi Ornate Gateway",
    renderIconPaths: () => (
      <g {...P}>
        <path d="M16 98 H144 M28 98 V46 Q80 16 132 46 V98" />
        <path d="M58 98 V66 Q80 41 102 66 V98" />
        <path d="M24 46 V26 M136 46 V26 M21 26 Q28 18 35 26 M125 26 Q132 18 139 26" />
        <path d="M64 27 Q80 11 96 27 M80 14 V7" />
      </g>
    ),
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M52 264 V118 Q160 50 268 118 V264 H198 V176 Q160 128 122 176 V264 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        <path d="M16 264 H304 M52 264 V118 Q160 52 268 118 V264" />
        <path d="M118 264 V178 Q160 124 202 178 V264" />
        <path d="M130 264 V184 Q160 142 190 184 V264" strokeOpacity="0.45" />
        <path d="M44 118 V76 M62 108 V76 M258 108 V76 M276 118 V76" />
        <path d="M39 76 Q53 56 67 76 M253 76 Q267 56 281 76 M130 68 Q160 36 190 68 M160 44 V26" />
        <path d="M74 148 V206 M92 148 V206 M228 148 V206 M246 148 V206" strokeOpacity="0.45" />
      </g>
    ),
  },
  Patna: {
    id: "Patna",
    cityLabel: "Patna",
    monumentName: "Golghar",
    tagline: "Ganga Bank Stupa Dome",
    renderIconPaths: () => (
      <g {...P}>
        <path d="M14 98 H146 M26 98 V85 H134 V98" />
        <path d="M30 85 C30 28, 130 28, 130 85" />
        <path d="M66 31 H94 M72 31 V23 H88 V31 M80 23 V16" />
        <path d="M32 82 C48 68, 60 54, 70 31 M128 82 C112 68, 100 54, 90 31" strokeOpacity="0.65" />
      </g>
    ),
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M50 264 V234 H58 C58 92, 262 92, 262 234 H270 V264 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        <path d="M16 264 H304 M50 264 V232 H270 V264" />
        <path d="M58 232 C58 84, 262 84, 262 232" />
        <path d="M132 104 H188 M142 104 V86 H178 V104 M160 86 V70" />
        <path d="M64 226 C98 188, 122 152, 140 104 M256 226 C222 188, 198 152, 180 104" strokeOpacity="0.65" />
        <path d="M78 226 C108 194, 130 162, 146 112 M242 226 C212 194, 190 162, 174 112" strokeOpacity="0.35" />
        <path d="M142 264 V224 H178 V264" />
      </g>
    ),
  },
  Noida: {
    id: "Noida",
    cityLabel: "Noida",
    monumentName: "NCR Skyline & Greenways",
    tagline: "Yamuna Expressway Corridor",
    renderIconPaths: () => (
      <g {...P}>
        <path d="M12 98 H148" />
        <path d="M26 98 V40 L48 34 V98 M54 98 V22 L82 16 V98 M88 98 V34 L112 40 V98 M118 98 V54 H136 V98" />
        <path d="M62 34 H74 M62 48 H74 M62 62 H74 M16 84 Q80 68 144 84" strokeOpacity="0.6" />
      </g>
    ),
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M52 264 V112 L94 94 V264 Z M108 264 V64 L162 44 V264 Z M174 264 V92 L222 108 V264 Z M234 264 V138 H274 V264 Z"
          fill="currentColor"
          fillOpacity="0.03"
          stroke="none"
        />
        <path d="M14 264 H306" />
        <path d="M52 264 V112 L94 94 V264 M108 264 V64 L162 44 V264 M174 264 V92 L222 108 V264 M234 264 V138 H274 V264" />
        <path d="M122 86 H148 M122 108 H148 M122 130 H148 M122 152 H148 M122 174 H148" strokeOpacity="0.45" />
        <path d="M64 132 H84 M64 154 H84 M64 176 H84 M186 128 H210 M186 150 H210 M186 172 H210" strokeOpacity="0.45" />
        <path d="M22 224 Q160 184 298 224" strokeOpacity="0.65" />
      </g>
    ),
  },
  Jaipur: {
    id: "Jaipur",
    cityLabel: "Jaipur",
    monumentName: "Hawa Mahal",
    tagline: "Pink City Jharokha Facade",
    renderIconPaths: () => (
      <g {...P}>
        <path d="M16 98 H144 M24 98 V66 H136 V98 M36 66 V46 H124 V66 M50 46 V30 H110 V46 M66 30 V18 H94 V30" />
        <path d="M72 18 Q80 9 88 18" />
      </g>
    ),
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M44 264 V178 H68 V130 H98 V88 H128 V58 H192 V88 H222 V130 H252 V178 H276 V264 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        <path d="M16 264 H304 M44 264 V178 H276 V264 M68 178 V130 H252 V178 M98 130 V88 H222 V130 M128 88 V58 H192 V88" />
        <path d="M144 58 Q160 36 176 58 M68 202 V244 M94 202 V244 M124 202 V244 M160 202 V244 M196 202 V244 M226 202 V244 M252 202 V244" strokeOpacity="0.5" />
      </g>
    ),
  },
  Chennai: {
    id: "Chennai",
    cityLabel: "Chennai",
    monumentName: "Kapaleeshwarar Gopuram",
    tagline: "Coastal Temple Tower",
    renderIconPaths: () => (
      <g {...P}>
        <path d="M16 98 H144 M38 98 L48 76 H112 L122 98 M48 76 L54 56 H106 L112 76 M54 56 L60 38 H100 L106 56 M60 38 L66 22 H94 L100 38" />
        <path d="M64 22 C68 11, 92 11, 96 22 M70 98 V78 H90 V98" />
      </g>
    ),
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path d="M16 264 H304 M72 264 L88 214 H232 L248 264 M88 214 L100 166 H220 L232 214 M100 166 L112 120 H208 L220 166 M112 120 L124 78 H196 L208 120" />
        <path d="M122 78 C130 48, 190 48, 198 78 M142 54 V40 M160 50 V34 M178 54 V40 M142 264 V224 H178 V264" />
      </g>
    ),
  },
  India: {
    id: "India",
    cityLabel: "India",
    monumentName: "Urban Horizon",
    tagline: "Indian Heritage Skyline",
    renderIconPaths: () => (
      <g {...P}>
        <path d="M10 98 H150 M24 98 V62 H46 V98 M54 98 V44 H106 V98 M68 98 V66 A12 12 0 0 1 92 66 V98 M62 44 C66 22, 94 22, 98 44 M114 98 V54 H136 V98" />
      </g>
    ),
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path d="M14 264 H306 M46 264 V154 H96 V264 M108 264 V108 H212 V264 M136 264 V184 A24 24 0 0 1 184 184 V264 M124 108 C134 56, 186 56, 196 108 M160 56 V36 M224 264 V134 H274 V264" />
      </g>
    ),
  },
};

export const QUICK_CITY_ORDER = [
  "Delhi",
  "Noida",
  "Mumbai",
  "Kolkata",
  "Bengaluru",
  "Patna",
  "Lucknow",
  "Hyderabad",
] as const;

export function resolveCityLandmark(cityName?: string): LandmarkSpec {
  const normalized = (cityName || "").toLowerCase();
  if (normalized.includes("delhi") || normalized.includes("gurgaon") || normalized.includes("gurugram")) {
    return CITY_LANDMARKS.Delhi;
  }
  if (normalized.includes("noida") || normalized.includes("ghaziabad")) return CITY_LANDMARKS.Noida;
  if (normalized.includes("mumbai") || normalized.includes("thane") || normalized.includes("navi mumbai")) {
    return CITY_LANDMARKS.Mumbai;
  }
  if (normalized.includes("bengaluru") || normalized.includes("bangalore")) return CITY_LANDMARKS.Bengaluru;
  if (normalized.includes("hyderabad")) return CITY_LANDMARKS.Hyderabad;
  if (normalized.includes("kolkata") || normalized.includes("howrah")) return CITY_LANDMARKS.Kolkata;
  if (normalized.includes("lucknow")) return CITY_LANDMARKS.Lucknow;
  if (normalized.includes("patna")) return CITY_LANDMARKS.Patna;
  if (normalized.includes("jaipur")) return CITY_LANDMARKS.Jaipur;
  if (normalized.includes("chennai")) return CITY_LANDMARKS.Chennai;
  return CITY_LANDMARKS.India;
}

export function LandmarkIcon({
  city,
  stroke = "currentColor",
  strokeWidth = 1.45,
  className = "w-full h-full",
}: {
  city: string;
  stroke?: string;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = resolveCityLandmark(city);
  return (
    <svg viewBox="0 0 160 112" fill="none" stroke={stroke} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      {spec.renderIconPaths()}
    </svg>
  );
}

export function MonumentBackdrop({
  city,
  stroke = "currentColor",
  strokeWidth = 1.45,
  className = "w-full h-full",
}: {
  city: string;
  stroke?: string;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = resolveCityLandmark(city);
  return (
    <svg viewBox="0 0 320 280" fill="none" stroke={stroke} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      {spec.renderBackdropPaths()}
    </svg>
  );
}
