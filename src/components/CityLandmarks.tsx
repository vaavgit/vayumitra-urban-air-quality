"use client";

import type { ReactNode } from "react";

export type RegionBiome =
  | "metro"
  | "himalayan"
  | "coastal"
  | "desert"
  | "riverine"
  | "deccan"
  | "northeast";

export interface LandmarkSpec {
  id: string;
  cityLabel: string;
  monumentName: string;
  tagline: string;
  biome: RegionBiome;
  cityKeywords: string[];
  stateKeywords?: string[];
  renderIconPaths?: () => ReactNode;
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
 * Dual-resolution Indian architectural & natural landmark illustrations covering
 * all 28 Indian States, 8 Union Territories, and major cities:
 * - renderIconPaths (160x112): crisp BookMyShow-style selector icons
 * - renderBackdropPaths (320x280): fine-line monumental elevations & regional silhouettes
 */
export const CITY_LANDMARKS: Record<string, LandmarkSpec> = {
  Delhi: {
    id: "Delhi",
    cityLabel: "Delhi",
    monumentName: "India Gate",
    tagline: "Kartavya Path Archway",
    biome: "metro",
    cityKeywords: ["new delhi", "delhi", "connaught", "dwarka", "rohini"],
    stateKeywords: ["national capital territory of delhi", "nct of delhi", "delhi"],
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
        <path
          d="M84 268 V84 H68 V74 H80 V62 H92 V50 H108 V38 H134 C142 26, 178 26, 186 38 H212 V50 H228 V62 H240 V74 H252 V84 H236 V268 H196 V168 A36 36 0 0 0 124 168 V268 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        <path d="M18 268 H302 M56 268 V256 H264 V268 M72 256 V244 H248 V256" />
        <path d="M84 244 V84 H236 V244" />
        <path d="M72 84 H248 V75 H72 Z M80 75 V63 H240 V75 M92 63 V51 H228 V63 M108 51 V39 H212 V51" />
        <path d="M132 39 C140 24, 180 24, 188 39" />
        <path d="M126 39 H194 M138 33 H182" strokeOpacity="0.55" />
        <path d="M82 70 H238 M96 57 H224 M112 45 H208" strokeOpacity="0.45" />
        <path d="M124 244 V166 A36 36 0 0 1 196 166 V244" />
        <path d="M133 244 V168 A27 27 0 0 1 187 168 V244" strokeOpacity="0.55" />
        <path d="M141 244 V170 A19 19 0 0 1 179 170 V244" strokeOpacity="0.32" />
        <path d="M84 114 H236 M84 136 H124 M196 136 H236 M84 168 H124 M196 168 H236 M84 202 H124 M196 202 H236" strokeOpacity="0.28" />
        <path d="M98 96 V228 M112 96 V228 M208 96 V228 M222 96 V228" strokeOpacity="0.45" />
        <circle cx="105" cy="122" r="5" strokeOpacity="0.55" />
        <circle cx="215" cy="122" r="5" strokeOpacity="0.55" />
        <path d="M99 228 V192 A6 6 0 0 1 111 192 V228 M209 228 V192 A6 6 0 0 1 221 192 V228" strokeOpacity="0.5" />
        <path d="M124 268 L142 215 M196 268 L178 215" strokeOpacity="0.25" />
      </g>
    ),
  },

  Noida: {
    id: "Noida",
    cityLabel: "Noida",
    monumentName: "NCR Skyline & Greenways",
    tagline: "Yamuna Expressway Corridor",
    biome: "metro",
    cityKeywords: ["noida", "greater noida", "ghaziabad", "indirapuram"],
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

  Gurugram: {
    id: "Gurugram",
    cityLabel: "Gurugram",
    monumentName: "Cyber Hub & Aravalli Ridge",
    tagline: "Aravalli Foothills & Glass Towers",
    biome: "metro",
    cityKeywords: ["gurugram", "gurgaon", "faridabad", "manesar"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M42 264 L78 134 L112 264 Z M118 264 V72 L156 54 L194 72 V264 Z M202 264 V116 L246 98 V264 Z"
          fill="currentColor"
          fillOpacity="0.03"
          stroke="none"
        />
        <path d="M14 264 H306 M18 232 Q86 196 156 226 Q230 188 302 224" strokeOpacity="0.45" />
        <path d="M44 264 L78 124 L112 264 M78 124 V264" />
        <path d="M56 198 L100 184 M50 228 L106 212" strokeOpacity="0.45" />
        <path d="M120 264 V74 L156 52 L192 74 V264 M156 52 V264" />
        <path d="M120 104 H192 M120 134 H192 M120 164 H192 M120 194 H192" strokeOpacity="0.4" />
        <path d="M202 264 V116 L248 98 V264 M214 140 H236 M214 166 H236 M214 192 H236" strokeOpacity="0.7" />
      </g>
    ),
  },

  Mumbai: {
    id: "Mumbai",
    cityLabel: "Mumbai",
    monumentName: "Gateway of India",
    tagline: "Apollo Bunder Waterfront",
    biome: "coastal",
    cityKeywords: ["mumbai", "thane", "navi mumbai", "kalyan", "dombivli", "vasai"],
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
        <path d="M124 254 V174 A36 36 0 0 1 196 174 V254" />
        <path d="M132 254 V176 A28 28 0 0 1 188 176 V254" strokeOpacity="0.45" />
        <path d="M58 254 V192 A18 18 0 0 1 94 192 V254 M226 254 V192 A18 18 0 0 1 262 192 V254" />
        <path d="M36 118 V86 H56 V118 M264 118 V86 H284 V118" />
        <path d="M34 86 L46 62 L58 86 M262 86 L274 62 L286 86 M46 62 V52 M274 62 V52" />
        <path d="M98 118 V74 H222 V118 M92 74 H228 M92 84 H228" />
        <path d="M130 74 C138 36, 182 36, 190 74 M160 36 V20" />
        <path d="M98 74 C103 48, 121 48, 126 74 M112 48 V38" strokeOpacity="0.75" />
        <path d="M194 74 C199 48, 217 48, 222 74 M208 48 V38" strokeOpacity="0.75" />
        <path d="M36 144 H284 M118 92 V110 M138 92 V110 M160 92 V110 M182 92 V110 M202 92 V110" strokeOpacity="0.42" />
      </g>
    ),
  },

  Pune: {
    id: "Pune",
    cityLabel: "Maharashtra",
    monumentName: "Shaniwar Wada & Sahyadri Crest",
    tagline: "Maratha Ramparts & Western Ghats",
    biome: "deccan",
    cityKeywords: ["pune", "nagpur", "nashik", "aurangabad", "chhatrapati sambhajinagar", "sambhajinagar", "kolhapur", "solapur", "satara", "amravati", "nanded"],
    stateKeywords: ["maharashtra"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M40 264 V134 H96 V84 H224 V134 H280 V264 H192 V186 Q160 152 128 186 V264 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        <path d="M14 264 H306 M18 192 Q56 154 92 178 M228 178 Q268 148 302 188" strokeOpacity="0.35" />
        {/* Stepped Maratha bastion towers */}
        <path d="M40 264 V134 H96 V264 M224 264 V134 H280 V264" />
        <path d="M36 134 H100 M220 134 H284 M44 134 V120 H56 V134 M68 134 V120 H80 V134 M240 134 V120 H252 V134 M264 134 V120 H276 V134" />
        {/* Central Delhi Darwaza + pitched Nagarkhana balcony */}
        <path d="M96 264 V124 H224 V264" />
        <path d="M84 124 L112 84 H208 L236 124 Z" />
        <path d="M128 264 V186 Q160 148 192 186 V264" />
        <path d="M160 186 V264 M142 204 H146 M174 204 H178 M142 224 H146 M174 224 H178" strokeOpacity="0.45" />
        <path d="M122 104 V124 M148 104 V124 M172 104 V124 M198 104 V124" strokeOpacity="0.5" />
      </g>
    ),
  },

  Bengaluru: {
    id: "Bengaluru",
    cityLabel: "Bengaluru",
    monumentName: "Vidhana Soudha",
    tagline: "Cubbon Park Civic Facade",
    biome: "deccan",
    cityKeywords: ["bengaluru", "bangalore", "electronic city", "whitefield", "yelahanka"],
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
        <path d="M126 106 C132 54, 188 54, 194 106 M160 54 V34" />
        <path d="M138 106 C142 74, 178 74, 182 106" strokeOpacity="0.45" />
        <path d="M90 106 C95 76, 115 76, 120 106 M105 76 V66" strokeOpacity="0.75" />
        <path d="M200 106 C205 76, 225 76, 230 106 M215 76 V66" strokeOpacity="0.75" />
        <path d="M36 146 C42 114, 62 114, 68 146 M252 146 C258 114, 278 114, 284 146" strokeOpacity="0.75" />
        <path d="M110 248 V164 M126 248 V164 M142 248 V164 M160 248 V164 M178 248 V164 M194 248 V164 M210 248 V164" />
        <path d="M104 164 H216 M108 146 L160 120 L212 146" />
        <path d="M46 172 V224 M64 172 V224 M82 172 V224 M238 172 V224 M256 172 V224 M274 172 V224" strokeOpacity="0.45" />
        <path d="M28 198 H104 M216 198 H292" strokeOpacity="0.32" />
      </g>
    ),
  },

  Hampi: {
    id: "Hampi",
    cityLabel: "Karnataka",
    monumentName: "Hampi Stone Chariot & Vijayanagara",
    tagline: "Tungabhadra Boulder Heritage",
    biome: "deccan",
    cityKeywords: ["hampi", "mysuru", "mysore", "mangaluru", "mangalore", "hubballi", "hubli", "dharwad", "belagavi", "belgaum", "udupi", "shivamogga", "ballari"],
    stateKeywords: ["karnataka"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M84 234 V134 H116 L128 84 H192 L204 134 H236 V234 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        <path d="M16 262 H304 M64 234 H256 V220 H64 Z" />
        {/* Carved Chariot Shikhara Vimana */}
        <path d="M88 220 V136 H232 V220 M112 136 L124 96 H196 L208 136 M128 96 L138 66 H182 L192 96 M140 66 C146 42, 174 42, 180 66 M160 42 V28" />
        {/* Pillared Mandapa front */}
        <path d="M108 220 V156 M134 220 V156 M160 220 V156 M186 220 V156 M212 220 V156" strokeOpacity="0.65" />
        {/* Sculpted Stone Chariot Wheels */}
        <circle cx="106" cy="242" r="20" />
        <circle cx="106" cy="242" r="6" />
        <circle cx="214" cy="242" r="20" />
        <circle cx="214" cy="242" r="6" />
        <path d="M106 222 V262 M86 242 H126 M214 222 V262 M194 242 H234" strokeOpacity="0.45" />
      </g>
    ),
  },

  Hyderabad: {
    id: "Hyderabad",
    cityLabel: "Hyderabad",
    monumentName: "Charminar",
    tagline: "Old City Four Minarets",
    biome: "deccan",
    cityKeywords: ["hyderabad", "secunderabad", "cyberabad", "hitech city"],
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
        <path d="M56 134 V46 M82 134 V46 M238 134 V46 M264 134 V46" />
        <path d="M52 94 H86 M52 68 H86 M234 94 H268 M234 68 H268" />
        <path d="M52 46 C58 26, 80 26, 86 46 M234 46 C240 26, 262 26, 268 46" />
        <path d="M69 26 V15 M251 26 V15" />
        <path d="M122 264 V186 Q160 140 198 186 V264" />
        <path d="M132 264 V192 Q160 154 188 192 V264" strokeOpacity="0.5" />
        <path d="M82 134 V98 H238 V134 M82 116 H238" />
        <path d="M100 134 V120 M118 134 V120 M136 134 V120 M154 134 V120 M166 134 V120 M184 134 V120 M202 134 V120 M220 134 V120" strokeOpacity="0.55" />
        <path d="M98 182 H112 M208 182 H222 M98 214 H112 M208 214 H222" strokeOpacity="0.4" />
      </g>
    ),
  },

  Warangal: {
    id: "Warangal",
    cityLabel: "Telangana",
    monumentName: "Kakatiya Kala Thoranam",
    tagline: "Warangal Sculpted Stone Arch",
    biome: "deccan",
    cityKeywords: ["warangal", "hanamkonda", "karimnagar", "nizamabad", "khammam", "mahbubnagar"],
    stateKeywords: ["telangana"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path d="M18 264 H302 M48 264 V246 H272 V264" />
        {/* Four carved vertical monolithic Kakatiya pillars */}
        <path d="M68 246 V98 H94 V246 M104 246 V106 H122 V246 M198 246 V106 H216 V246 M226 246 V98 H252 V246" />
        {/* Ornate lintel beams & central makara arch */}
        <path d="M44 98 H276 M54 84 H266 M66 84 V70 H254 V84" />
        <path d="M114 70 C130 42, 190 42, 206 70 M142 70 C150 52, 170 52, 178 70" />
        <path d="M122 146 H198 M122 162 H198 M81 116 V228 M239 116 V228" strokeOpacity="0.45" />
      </g>
    ),
  },

  Kolkata: {
    id: "Kolkata",
    cityLabel: "Kolkata",
    monumentName: "Victoria Memorial",
    tagline: "Maidan Marble Pavilion",
    biome: "riverine",
    cityKeywords: ["kolkata", "calcutta", "howrah", "durgapur", "asansol", "kharagpur", "haldia", "bardhaman"],
    stateKeywords: ["west bengal"],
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

  Darjeeling: {
    id: "Darjeeling",
    cityLabel: "Darjeeling",
    monumentName: "Batasia Loop & Kanchenjunga",
    tagline: "Tea Terraces & Himalayan Peaks",
    biome: "himalayan",
    cityKeywords: ["darjeeling", "siliguri", "kalimpong", "kurseong", "mirik"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M16 218 L76 124 L116 154 L164 62 L212 136 L252 102 L304 218 Z"
          fill="currentColor"
          fillOpacity="0.03"
          stroke="none"
        />
        {/* Jagged snow skyline */}
        <path d="M16 218 L76 124 L116 154 L164 62 L212 136 L252 102 L304 218" />
        <path d="M144 102 L164 114 L182 98 M62 146 L76 156 L92 144" strokeOpacity="0.45" />
        {/* Swinging tea-garden terraces & Toy Train viaduct */}
        <path d="M18 242 Q96 214 176 238 Q242 256 302 224" strokeOpacity="0.7" />
        <path d="M44 264 H276 M68 264 V234 M104 264 V230 M140 264 V232 M176 264 V236 M212 264 V238 M248 264 V232" strokeOpacity="0.55" />
        <path d="M126 226 H162 V214 H126 Z M168 228 H196 V218 H168 Z" />
      </g>
    ),
  },

  Lucknow: {
    id: "Lucknow",
    cityLabel: "Lucknow",
    monumentName: "Rumi Darwaza",
    tagline: "Awadhi Ornate Gateway",
    biome: "riverine",
    cityKeywords: ["lucknow", "kanpur", "barabanki", "unnao"],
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

  Agra: {
    id: "Agra",
    cityLabel: "Agra",
    monumentName: "Taj Mahal",
    tagline: "Yamuna Marble Mausoleum",
    biome: "riverine",
    cityKeywords: ["agra", "mathura", "vrindavan", "firozabad"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M84 236 V142 H236 V236 Z M126 142 C126 78, 194 78, 194 142 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        {/* Plinth terrace & reflecting pool */}
        <path d="M16 264 H304 M36 236 H284 V250 H36 Z" />
        <path d="M132 250 L118 272 M188 250 L202 272 M160 250 V272" strokeOpacity="0.35" />
        {/* Four flanking slender minarets */}
        <path d="M44 236 L48 110 H58 L62 236 M258 236 L262 110 H272 L276 236" />
        <path d="M46 156 H60 M47 128 H59 M260 156 H274 M261 128 H273 M53 110 C50 98, 56 98, 53 110 M267 110 C264 98, 270 98, 267 110" />
        {/* Central marble pishtaq & recessed vaulted iwan */}
        <path d="M84 236 V142 H236 V236" />
        <path d="M126 142 V128 H194 V142 M136 236 V178 Q160 144 184 178 V236" />
        <path d="M126 236 V164 Q160 130 194 164 V236" strokeOpacity="0.45" />
        {/* Iconic bulbous onion dome + flanking chhatris */}
        <path d="M126 128 C118 82, 148 58, 160 46 C172 58, 202 82, 194 128" />
        <path d="M160 46 V26" />
        <path d="M96 142 C99 116, 115 116, 118 142 M202 142 C205 116, 221 116, 224 142" />
        <path d="M96 190 H112 M208 190 H224 M96 214 H112 M208 214 H224" strokeOpacity="0.45" />
      </g>
    ),
  },

  Varanasi: {
    id: "Varanasi",
    cityLabel: "Uttar Pradesh",
    monumentName: "Kashi Dashashwamedh Ghats",
    tagline: "Ganga Temple Spires & Steps",
    biome: "riverine",
    cityKeywords: ["varanasi", "banaras", "kashi", "prayagraj", "allahabad", "ayodhya", "gorakhpur", "meerut", "bareilly", "aligarh", "jhansi", "moradabad"],
    stateKeywords: ["uttar pradesh"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M54 214 V134 L76 74 L98 134 V214 Z M118 214 V116 L160 42 L202 116 V214 Z M222 214 V144 L244 92 L266 144 V214 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        {/* Clustered Nagara Shikhara temple spires */}
        <path d="M54 214 V134 Q64 96 76 70 Q88 96 98 134 V214 M76 70 V56" />
        <path d="M116 214 V120 Q136 74 160 36 Q184 74 204 120 V214 M160 36 V20 M148 54 H172" />
        <path d="M222 214 V142 Q232 108 244 84 Q256 108 266 142 V214 M244 84 V70" />
        {/* Stepped stone bathing ghats + Ganga boat */}
        <path d="M18 214 H302 M26 226 H294 M34 238 H286 M24 252 Q96 244 164 254 Q232 262 296 250" />
        <path d="M98 252 Q122 264 148 252 L140 246 H106 Z M172 254 Q196 266 220 254" strokeOpacity="0.65" />
      </g>
    ),
  },

  Patna: {
    id: "Patna",
    cityLabel: "Patna",
    monumentName: "Golghar",
    tagline: "Ganga Bank Stupa Dome",
    biome: "riverine",
    cityKeywords: ["patna", "muzaffarpur", "bhagalpur", "darbhanga", "purnia", "ara", "begusarai"],
    stateKeywords: ["bihar"],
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

  BodhGaya: {
    id: "BodhGaya",
    cityLabel: "Bodh Gaya",
    monumentName: "Mahabodhi Temple Spire",
    tagline: "UNESCO Sacred Bodhi Precinct",
    biome: "riverine",
    cityKeywords: ["bodh gaya", "bodhgaya", "gaya", "nalanda", "rajgir"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M84 264 V200 H112 L134 62 H186 L208 200 H236 V264 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        <path d="M18 264 H302 M68 264 V212 H252 V264" />
        {/* Truncated pyramidal Mahabodhi tower & corner shrines */}
        <path d="M116 212 L138 62 H182 L204 212 M146 62 L152 38 H168 L174 62 M160 38 V22" />
        <path d="M126 184 H194 M130 156 H190 M133 128 H187 M136 100 H184 M140 78 H180" strokeOpacity="0.45" />
        <path d="M76 212 V170 L88 142 L100 170 V212 M220 212 V170 L232 142 L244 170 V212" />
        <path d="M144 264 V224 H176 V264" />
      </g>
    ),
  },

  Shimla: {
    id: "Shimla",
    cityLabel: "Himachal Pradesh",
    monumentName: "Christ Church & Himalayan Ridge",
    tagline: "Deodar Pines & Snow Peaks",
    biome: "himalayan",
    cityKeywords: [
      "shimla", "simla", "manali", "dharamshala", "dharamsala", "mcleodganj",
      "kullu", "solan", "mandi", "dalhousie", "kasol", "kangra", "palampur", "kasauli", "chamba",
    ],
    stateKeywords: ["himachal pradesh", "himachal"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        {/* Faint mountain & church wash — distinct pointed peaks, zero arch resemblance */}
        <path
          d="M14 248 L68 156 L106 186 L160 116 L216 184 L256 146 L306 248 Z"
          fill="currentColor"
          fillOpacity="0.025"
          stroke="none"
        />
        {/* Layered Himalayan ridges */}
        <path d="M14 236 L68 152 L106 184 M214 182 L256 144 L306 234" strokeOpacity="0.55" />
        <path d="M54 176 L68 184 L82 174 M242 166 L256 174 L270 164" strokeOpacity="0.35" />
        {/* Christ Church Neo-Gothic Spire & Pitched Gables on The Ridge */}
        <path d="M18 264 H302 M96 264 V178 H224 V264" />
        <path d="M132 178 V88 H188 V178 M136 88 L160 36 L184 88 M160 36 V20" />
        {/* Corner Gothic pinnacles & clock dial */}
        <path d="M130 88 V70 M190 88 V70 M112 178 L132 152 M208 178 L188 152" />
        <circle cx="160" cy="112" r="9" />
        <path d="M160 112 V106 M160 112 L164 115" strokeOpacity="0.65" />
        {/* Pointed lancet windows & entry gable */}
        <path d="M148 164 V142 Q160 128 172 142 V164 M142 264 V212 Q160 186 178 212 V264" />
        {/* Flanking Himalayan Deodar cedar pine silhouettes */}
        <path d="M46 264 V172 M32 238 L46 210 L60 238 M35 212 L46 186 L57 212 M38 188 L46 168 L54 188" strokeOpacity="0.65" />
        <path d="M274 264 V172 M260 238 L274 210 L288 238 M263 212 L274 186 L285 212 M266 188 L274 168 L282 188" strokeOpacity="0.65" />
      </g>
    ),
  },

  Dehradun: {
    id: "Dehradun",
    cityLabel: "Uttarakhand",
    monumentName: "Laxman Jhula & Garhwal Peaks",
    tagline: "Ganga Valley & Pine Foothills",
    biome: "himalayan",
    cityKeywords: [
      "dehradun", "rishikesh", "haridwar", "nainital", "mussoorie",
      "haldwani", "almora", "roorkee", "rudrapur", "kedarnath", "badrinath", "pithoragarh",
    ],
    stateKeywords: ["uttarakhand", "uttaranchal"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path d="M16 206 L74 128 L124 162 L182 114 L244 156 L304 202" strokeOpacity="0.4" />
        {/* Suspension bridge towers & swooping catenary cables over Ganga */}
        <path d="M62 246 V92 L76 62 L90 92 V246 M230 246 V92 L244 62 L258 92 V246" />
        <path d="M76 62 Q160 166 244 62 M20 138 Q48 112 76 62 M244 62 Q272 112 300 138" />
        <path d="M24 176 H296 M104 114 V176 M132 138 V176 M160 144 V176 M188 138 V176 M216 114 V176" strokeOpacity="0.55" />
        <path d="M20 256 Q90 244 160 256 Q230 266 300 252" strokeOpacity="0.6" />
      </g>
    ),
  },

  Srinagar: {
    id: "Srinagar",
    cityLabel: "Jammu & Kashmir",
    monumentName: "Dal Lake Shikara & Zabarwan",
    tagline: "Chinar Waterfront & Snow Ridges",
    biome: "himalayan",
    cityKeywords: ["srinagar", "jammu", "gulmarg", "pahalgam", "anantnag", "baramulla", "sonamarg", "katra", "udhampur"],
    stateKeywords: ["jammu and kashmir", "jammu & kashmir", "kashmir", "jammu"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M16 188 L72 108 L122 146 L176 74 L232 134 L274 96 L306 188 Z"
          fill="currentColor"
          fillOpacity="0.025"
          stroke="none"
        />
        {/* Zabarwan jagged alpine horizon & wooden houseboat silhouette */}
        <path d="M16 188 L72 108 L122 146 L176 74 L232 134 L274 96 L306 188" />
        <path d="M158 104 L176 116 L194 102 M56 132 L72 142 L86 130" strokeOpacity="0.4" />
        {/* Shikara canopy boat gliding on serene lake */}
        <path d="M72 222 Q158 248 248 214 L224 234 Q160 250 96 234 Z" />
        <path d="M124 224 V192 Q160 176 196 192 V224 M118 194 H202" />
        <path d="M18 250 H302 M48 262 H152 M186 262 H276" strokeOpacity="0.5" />
      </g>
    ),
  },

  Leh: {
    id: "Leh",
    cityLabel: "Ladakh",
    monumentName: "Thiksey Monastery & Pangong Ridge",
    tagline: "Indus High Himalayas & Chortens",
    biome: "himalayan",
    cityKeywords: ["leh", "kargil", "nubra", "pangong", "hemis"],
    stateKeywords: ["ladakh"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        {/* Rugged Karakoram mountains */}
        <path d="M14 236 L78 134 L126 168 L178 86 L236 142 L286 92 L306 154" strokeOpacity="0.45" />
        {/* Tapering inward Ladakhi monastery walls rising up ridge */}
        <path d="M76 254 L94 156 H226 L244 254 Z M108 156 L120 104 H200 L212 156 Z M132 104 V72 H188 V104" />
        <path d="M128 72 L160 54 L192 72 M160 54 V36" />
        <path d="M104 186 H216 M112 134 H208" strokeOpacity="0.45" />
        {/* Prayer flag garlands & chorten */}
        <path d="M36 178 Q84 206 128 164 M192 164 Q236 206 286 178" strokeOpacity="0.55" strokeDasharray="4 4" />
      </g>
    ),
  },

  Chandigarh: {
    id: "Chandigarh",
    cityLabel: "Chandigarh",
    monumentName: "Open Hand Monument",
    tagline: "Capitol Complex · Le Corbusier",
    biome: "metro",
    cityKeywords: ["chandigarh", "panchkula", "mohali", "zirakpur"],
    stateKeywords: ["chandigarh"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M150 228 V144 C122 140, 102 114, 118 82 L144 46 L156 80 L170 42 L182 82 L198 46 L204 92 L228 84 C222 120, 198 140, 170 144 V228 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        <path d="M18 264 H302 M56 264 V246 H264 V264 M94 246 V228 H226 V246" />
        {/* Monolithic flared pedestal & Trench of Contemplation */}
        <path d="M148 228 L152 146 H168 L172 228" />
        {/* Sculptural soaring Open Hand / Dove */}
        <path d="M152 146 C122 142, 100 114, 116 82 L142 46 L154 84 L168 40 L180 84 L196 46 L202 92 L230 82 C222 118, 196 142, 168 146" />
        <path d="M126 112 Q160 124 196 108" strokeOpacity="0.4" />
      </g>
    ),
  },

  Amritsar: {
    id: "Amritsar",
    cityLabel: "Punjab",
    monumentName: "Sri Harmandir Sahib",
    tagline: "Golden Temple & Amrit Sarovar",
    biome: "metro",
    cityKeywords: ["amritsar", "ludhiana", "jalandhar", "patiala", "bathinda", "pathankot", "hoshiarpur", "moga", "batala"],
    stateKeywords: ["punjab"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M78 214 V134 H242 V214 Z M118 112 C122 52, 198 52, 202 112 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        {/* Two-tiered Harmandir Sahib sanctuary */}
        <path d="M78 214 V134 H242 V214 M94 134 V108 H226 V134 M72 134 H248 M90 108 H230" />
        {/* Fluted lotus dome & kalash pinnacle */}
        <path d="M122 108 C126 54, 194 54, 198 108 M160 54 V32" />
        <path d="M140 108 C142 74, 178 74, 180 108" strokeOpacity="0.45" />
        {/* Corner golden chhatri domes */}
        <path d="M84 108 C88 86, 108 86, 112 108 M208 108 C212 86, 232 86, 236 108" />
        {/* Parikrama marble causeway over Amrit Sarovar reflections */}
        <path d="M18 214 H302 M136 214 V264 M184 214 V264" />
        <path d="M36 234 H118 M202 234 H284 M54 252 H112 M208 252 H266" strokeOpacity="0.45" />
      </g>
    ),
  },

  Haryana: {
    id: "Haryana",
    cityLabel: "Haryana",
    monumentName: "Brahma Sarovar & Surajkund Terraces",
    tagline: "Ancient Sun Pool & Stepped Amphitheatre",
    biome: "metro",
    cityKeywords: ["kurukshetra", "panipat", "karnal", "ambala", "hisar", "rohtak", "sonipat", "bhiwani", "sirsa", "rewari"],
    stateKeywords: ["haryana"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path d="M18 264 H302 M34 242 H286 M52 220 H268" strokeOpacity="0.55" />
        {/* Semicircular Surajkund amphitheatre steps & central Sarovar pavilion */}
        <path d="M58 220 A102 68 0 0 1 262 220" strokeOpacity="0.5" />
        <path d="M112 220 V142 H208 V220 M122 142 C130 96, 190 96, 198 142 M160 96 V76" />
        <path d="M88 184 V220 M232 184 V220 M142 220 V168 H178 V220" />
      </g>
    ),
  },

  Jaipur: {
    id: "Jaipur",
    cityLabel: "Rajasthan",
    monumentName: "Hawa Mahal",
    tagline: "Pink City Jharokha Palace",
    biome: "desert",
    cityKeywords: ["jaipur", "ajmer", "kota", "alwar", "bikaner", "sikar", "bhilwara", "pushkar"],
    stateKeywords: ["rajasthan"],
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
        {/* Semi-octagonal curved bangaldar jharokha bays */}
        <path d="M138 58 Q160 32 182 58 M72 130 Q84 114 96 130 M224 130 Q236 114 248 130" />
        <path d="M104 88 Q116 72 128 88 M192 88 Q204 72 216 88" />
        <path d="M68 202 V244 M94 202 V244 M124 202 V244 M160 202 V244 M196 202 V244 M226 202 V244 M252 202 V244" strokeOpacity="0.5" />
        <path d="M98 144 V166 M132 144 V166 M160 144 V166 M188 144 V166 M222 144 V166" strokeOpacity="0.45" />
      </g>
    ),
  },

  Udaipur: {
    id: "Udaipur",
    cityLabel: "Mewar & Marwar",
    monumentName: "Lake Palace & Mehrangarh Ramparts",
    tagline: "Aravalli Lakes & Sandstone Battlements",
    biome: "desert",
    cityKeywords: ["udaipur", "jodhpur", "jaisalmer", "mount abu", "chittorgarh", "pali"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M54 222 V124 H266 V222 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        <path d="M18 222 H302 M54 222 V126 H266 V222" />
        <path d="M72 126 C78 96, 102 96, 108 126 M138 126 C146 82, 174 82, 182 126 M212 126 C218 96, 242 96, 248 126" />
        <path d="M92 222 V168 Q106 148 120 168 V222 M146 222 V164 Q160 142 174 164 V222 M200 222 V168 Q214 148 228 168 V222" strokeOpacity="0.55" />
        <path d="M34 240 H286 M56 254 H264" strokeOpacity="0.45" />
      </g>
    ),
  },

  Ahmedabad: {
    id: "Ahmedabad",
    cityLabel: "Gujarat",
    monumentName: "Sidi Saiyyed Lattice & Sabarmati Vav",
    tagline: "Carved Stone Jali & Stepwells",
    biome: "desert",
    cityKeywords: [
      "ahmedabad", "amdavad", "surat", "vadodara", "rajkot", "gandhinagar",
      "bhavnagar", "jamnagar", "bhuj", "kutch", "dwarka", "somnath", "junagadh", "anand",
    ],
    stateKeywords: ["gujarat"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path d="M18 264 H302 M46 264 V102 H274 V264" />
        {/* Semicircular Sidi Saiyyed Tree-of-Life Lattice Arch */}
        <path d="M88 214 A72 72 0 0 1 232 214 H88 Z" />
        {/* Stylized branching tree motif inside the semicircular jali window */}
        <path d="M160 214 V154 M160 194 Q132 184 114 202 M160 194 Q188 184 206 202 M160 176 Q136 164 128 176 M160 176 Q184 164 192 176" strokeOpacity="0.65" />
        <path d="M46 102 H274 M60 102 V84 H260 V102 M56 214 H264" strokeOpacity="0.5" />
        <path d="M98 264 V230 H126 V264 M146 264 V230 H174 V264 M194 264 V230 H222 V264" strokeOpacity="0.45" />
      </g>
    ),
  },

  Goa: {
    id: "Goa",
    cityLabel: "Goa",
    monumentName: "Basilica of Bom Jesus & Palms",
    tagline: "Konkan Coast & Mandovi Surf",
    biome: "coastal",
    cityKeywords: ["panaji", "panjim", "margao", "madgaon", "vasco", "mapusa", "ponda", "calangute", "canacona"],
    stateKeywords: ["goa"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M96 246 V108 Q160 66 224 108 V246 Z"
          fill="currentColor"
          fillOpacity="0.03"
          stroke="none"
        />
        {/* Laterite Baroque facade & scrolled gable pediment */}
        <path d="M96 246 V122 H224 V246 M108 122 V84 Q160 44 212 84 V122 M160 54 V34" />
        <path d="M138 246 V196 A22 22 0 0 1 182 196 V246 M112 162 V142 H130 V162 M190 162 V142 H208 V162" />
        <circle cx="160" cy="96" r="10" strokeOpacity="0.65" />
        {/* Leaning coastal coconut palms & Arabian sea waves */}
        <path d="M52 246 Q46 196 34 156 M34 156 Q16 148 12 162 M34 156 Q44 138 58 148 M34 156 Q24 136 16 142" strokeOpacity="0.65" />
        <path d="M268 246 Q274 196 286 156 M286 156 Q304 148 308 162 M286 156 Q276 138 262 148 M286 156 Q296 136 304 142" strokeOpacity="0.65" />
        <path d="M16 254 Q88 244 160 256 Q232 266 304 252" strokeOpacity="0.5" />
      </g>
    ),
  },

  Bhopal: {
    id: "Bhopal",
    cityLabel: "Madhya Pradesh",
    monumentName: "Sanchi Great Stupa & Torana",
    tagline: "Malwa Sandstone Dome & Carved Gate",
    biome: "deccan",
    cityKeywords: ["bhopal", "indore", "gwalior", "jabalpur", "ujjain", "sanchi", "khajuraho", "rewa", "sagar", "satna"],
    stateKeywords: ["madhya pradesh"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M62 224 C62 84, 258 84, 258 224 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        <path d="M16 264 H304 M48 264 V224 H272 V264" />
        {/* Hemispherical Stupa dome + square harmika & triple chatra umbrellas */}
        <path d="M64 224 C64 84, 256 84, 256 224" />
        <path d="M140 120 V96 H180 V120 M160 96 V52 M144 76 H176 M148 64 H172 M152 54 H168" />
        {/* Sculpted triple-beam Torana archway in foreground */}
        <path d="M124 264 V156 M196 264 V156 M108 164 Q160 156 212 164 M104 180 Q160 172 216 180 M110 196 Q160 188 210 196" />
        <path d="M64 224 V248 M84 224 V248 M104 224 V248 M216 224 V248 M236 224 V248 M256 224 V248" strokeOpacity="0.45" />
      </g>
    ),
  },

  Raipur: {
    id: "Raipur",
    cityLabel: "Chhattisgarh",
    monumentName: "Chitrakote Falls & Bastar Terraces",
    tagline: "Indravati Horseshoe Cascades",
    biome: "riverine",
    cityKeywords: ["raipur", "bilaspur", "bhilai", "durg", "jagdalpur", "korba", "raigarh"],
    stateKeywords: ["chhattisgarh"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        {/* Sweeping plateau escarpment */}
        <path d="M18 148 H84 Q160 132 236 148 H302" />
        <path d="M48 148 L40 242 M272 148 L280 242" strokeOpacity="0.6" />
        {/* Ribbons of falling Indravati water */}
        <path d="M88 148 V244 M112 144 V246 M136 140 V248 M160 138 V248 M184 140 V248 M208 144 V246 M232 148 V244" strokeOpacity="0.55" />
        {/* Mist basin & sal tree skyline */}
        <path d="M16 254 Q88 242 160 256 Q232 266 304 252" />
        <path d="M46 148 V102 M34 126 Q46 104 58 126 M274 148 V102 M262 126 Q274 104 286 126" strokeOpacity="0.6" />
      </g>
    ),
  },

  Ranchi: {
    id: "Ranchi",
    cityLabel: "Jharkhand",
    monumentName: "Hundru Cascades & Pahari Mandir",
    tagline: "Chotanagpur Plateau & Sal Forests",
    biome: "riverine",
    cityKeywords: ["ranchi", "jamshedpur", "dhanbad", "bokaro", "deoghar", "hazaribagh", "giridih"],
    stateKeywords: ["jharkhand"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        {/* Hillock crowned by Ranchi Pahari Mandir + cascading Hundru cliff */}
        <path d="M16 256 Q72 132 160 124 Q248 132 304 256" strokeOpacity="0.5" />
        <path d="M138 124 V82 L160 44 L182 82 V124 M160 44 V28" />
        <path d="M98 166 V256 M114 160 V256 M130 156 V256" strokeOpacity="0.5" />
        <path d="M18 262 H302" strokeOpacity="0.6" />
      </g>
    ),
  },

  Bhubaneswar: {
    id: "Bhubaneswar",
    cityLabel: "Odisha",
    monumentName: "Konark Wheel & Kalinga Deula",
    tagline: "Sun Temple Chariot & Coastal Shikhara",
    biome: "coastal",
    cityKeywords: ["bhubaneswar", "puri", "konark", "cuttack", "rourkela", "sambalpur", "berhampur", "balasore"],
    stateKeywords: ["odisha", "orissa"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M116 244 V134 Q138 72 160 44 Q182 72 204 134 V244 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        {/* Curved Rekha Deula shikhara with fluted amalaka disc */}
        <path d="M116 244 V142 Q128 84 148 54 H172 Q192 84 204 142 V244" />
        <ellipse cx="160" cy="48" rx="18" ry="6" />
        <path d="M160 42 V24 M124 166 H196 M128 136 H192 M134 106 H186 M142 78 H178" strokeOpacity="0.45" />
        {/* Iconic Konark carved spoked chariot wheels flanking base */}
        <circle cx="76" cy="222" r="28" />
        <circle cx="76" cy="222" r="7" />
        <path d="M76 194 V250 M48 222 H104 M56 202 L96 242 M96 202 L56 242" strokeOpacity="0.5" />
        <circle cx="244" cy="222" r="28" />
        <circle cx="244" cy="222" r="7" />
        <path d="M244 194 V250 M216 222 H272 M224 202 L264 242 M264 202 L224 242" strokeOpacity="0.5" />
        <path d="M16 262 H304" />
      </g>
    ),
  },

  Visakhapatnam: {
    id: "Visakhapatnam",
    cityLabel: "Andhra Pradesh",
    monumentName: "Dolphin's Nose & Amaravati Stupa",
    tagline: "Eastern Ghats Beacon & Bay Waves",
    biome: "coastal",
    cityKeywords: [
      "visakhapatnam", "vizag", "vijayawada", "tirupati", "amaravati",
      "guntur", "nellore", "kurnool", "rajahmundry", "kakinada", "anantapur", "kadapa",
    ],
    stateKeywords: ["andhra pradesh", "andhra"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path d="M16 232 Q72 152 138 148 L194 218 H304" strokeOpacity="0.55" />
        {/* Coastal Lighthouse on Dolphin's Nose ridge */}
        <path d="M108 148 L118 76 H134 L144 148 M112 76 H140 M118 76 V62 H134 V76 M114 62 L126 48 L138 62" />
        <path d="M148 64 L184 52 M148 72 L184 82" strokeOpacity="0.45" strokeDasharray="3 4" />
        {/* Amaravati dome & shimmering Bay of Bengal waves */}
        <path d="M196 218 C198 158, 266 158, 268 218 M232 162 V144" />
        <path d="M16 246 Q84 236 152 248 Q224 258 304 244 M32 264 Q108 254 184 264 Q248 272 296 260" strokeOpacity="0.55" />
      </g>
    ),
  },

  Chennai: {
    id: "Chennai",
    cityLabel: "Tamil Nadu",
    monumentName: "Dravidian Temple Gopuram",
    tagline: "Coromandel Sculpted Tower & Coast",
    biome: "coastal",
    cityKeywords: [
      "chennai", "madras", "madurai", "coimbatore", "tiruchirappalli",
      "trichy", "salem", "thanjavur", "vellore", "erode", "tirunelveli", "kanyakumari", "rameswaram",
    ],
    stateKeywords: ["tamil nadu"],
    renderIconPaths: () => (
      <g {...P}>
        <path d="M16 98 H144 M38 98 L48 76 H112 L122 98 M48 76 L54 56 H106 L112 76 M54 56 L60 38 H100 L106 56 M60 38 L66 22 H94 L100 38" />
        <path d="M64 22 C68 11, 92 11, 96 22 M70 98 V78 H90 V98" />
      </g>
    ),
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M72 254 L88 206 L100 160 L112 116 L124 76 H196 L208 116 L220 160 L232 206 L248 254 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        <path d="M16 254 H304 M72 254 L88 206 H232 L248 254 M88 206 L100 160 H220 L232 206 M100 160 L112 116 H208 L220 160 M112 116 L124 76 H196 L208 116" />
        <path d="M122 76 C130 46, 190 46, 198 76 M142 52 V38 M160 48 V32 M178 52 V38 M142 254 V216 H178 V254" />
        <path d="M112 206 V174 M144 206 V174 M176 206 V174 M208 206 V174 M124 160 V130 M160 160 V130 M196 160 V130" strokeOpacity="0.4" />
        <path d="M22 266 Q96 258 164 266 Q234 274 298 264" strokeOpacity="0.45" />
      </g>
    ),
  },

  Ooty: {
    id: "Ooty",
    cityLabel: "Nilgiris",
    monumentName: "Nilgiri Blue Peaks & Mountain Rail",
    tagline: "Shola Mist & Tea Estate Arches",
    biome: "himalayan",
    cityKeywords: ["ooty", "udhagamandalam", "kodaikanal", "coonoor", "yercaud", "nilgiris"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path d="M14 218 Q78 134 152 174 Q226 112 306 208" strokeOpacity="0.45" />
        <path d="M36 256 H284 M56 204 H264 M76 256 V204 M118 256 V204 M160 256 V204 M202 256 V204 M244 256 V204" />
        <path d="M76 230 A21 21 0 0 1 118 230 M118 230 A21 21 0 0 1 160 230 M160 230 A21 21 0 0 1 202 230 M202 230 A21 21 0 0 1 244 230" />
      </g>
    ),
  },

  Kochi: {
    id: "Kochi",
    cityLabel: "Kerala",
    monumentName: "Kettuvallam & Cheena Vala Nets",
    tagline: "Backwater Canals & Coconut Palms",
    biome: "coastal",
    cityKeywords: [
      "kochi", "cochin", "thiruvananthapuram", "trivandrum", "kozhikode", "calicut",
      "thrissur", "munnar", "alappuzha", "alleppey", "kollam", "kannur", "kottayam", "palakkad",
    ],
    stateKeywords: ["kerala"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        {/* Cantilevered Chinese fishing nets (Cheena Vala) */}
        <path d="M224 236 L256 122 L296 174 M256 122 L210 88 M210 88 L266 146 M210 88 L194 176 L248 164 Z" strokeOpacity="0.7" />
        {/* Iconic thatched arched bamboo Kettuvallam Houseboat */}
        <path d="M44 226 Q118 252 198 218 L178 242 Q122 256 64 240 Z" />
        <path d="M72 228 C78 166, 156 162, 168 224" />
        <path d="M98 180 V228 M124 178 V226 M148 184 V226" strokeOpacity="0.45" />
        {/* Leaning Malabar palms */}
        <path d="M42 236 Q38 176 28 134 M28 134 Q10 126 8 142 M28 134 Q38 114 52 126 M28 134 Q16 112 10 122" strokeOpacity="0.65" />
        <path d="M16 254 Q94 244 166 256 Q238 266 304 252 M36 266 H276" strokeOpacity="0.5" />
      </g>
    ),
  },

  Guwahati: {
    id: "Guwahati",
    cityLabel: "Assam",
    monumentName: "Kamakhya Shikhara & Brahmaputra",
    tagline: "Nilachal Hill & River Ripples",
    biome: "northeast",
    cityKeywords: ["guwahati", "dibrugarh", "silchar", "jorhat", "tezpur", "kaziranga", "tinsukia", "nagaon"],
    stateKeywords: ["assam"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path d="M18 222 Q160 156 302 222" strokeOpacity="0.35" />
        {/* Nilachal beehive ribbed domes */}
        <path d="M84 218 V152 Q100 112 116 152 V218 M116 218 V116 Q160 54 204 116 V218 M204 218 V152 Q220 112 236 152 V218" />
        <path d="M160 66 V42 M136 124 H184 M128 148 H192 M122 174 H198" strokeOpacity="0.5" />
        <path d="M16 240 Q90 228 162 242 Q234 254 304 238 M28 258 H292" strokeOpacity="0.55" />
      </g>
    ),
  },

  Shillong: {
    id: "Shillong",
    cityLabel: "Meghalaya",
    monumentName: "Living Root Bridge & Khasi Gorge",
    tagline: "Misty Rainforest Falls",
    biome: "northeast",
    cityKeywords: ["shillong", "cherrapunji", "sohra", "tura", "jowai", "dawki"],
    stateKeywords: ["meghalaya"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path d="M16 238 L66 136 H102 L120 238 M200 238 L218 136 H254 L304 238" strokeOpacity="0.4" />
        {/* Seven Sisters waterfall ribbons behind woven root span */}
        <path d="M138 104 V246 M160 98 V246 M182 104 V246" strokeOpacity="0.4" />
        {/* Aerial woven banyan living root bridge */}
        <path d="M44 188 Q160 138 276 188 M44 214 Q160 166 276 214" />
        <path d="M72 198 L92 170 M108 188 L128 158 M160 176 V150 M212 188 L192 158 M248 198 L228 170" strokeOpacity="0.65" />
        <path d="M18 256 H302" strokeOpacity="0.55" />
      </g>
    ),
  },

  Gangtok: {
    id: "Gangtok",
    cityLabel: "Sikkim",
    monumentName: "Rumtek Pagoda & Kanchenjunga",
    tagline: "Eastern Himalayan Prayer Flags",
    biome: "himalayan",
    cityKeywords: ["gangtok", "namchi", "pelling", "lachung", "ravangla", "gyalshing"],
    stateKeywords: ["sikkim"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path d="M14 214 L74 128 L122 158 L166 64 L214 138 L262 96 L306 206" strokeOpacity="0.4" />
        {/* Tiered Sikkim monastery pavilion with upturned eaves */}
        <path d="M88 252 V176 H232 V252" />
        <path d="M72 176 Q160 150 248 176 L218 148 H102 Z M90 148 Q160 124 230 148 L196 116 H124 Z" />
        <path d="M160 116 V92 M146 252 V210 H174 V252" />
        <path d="M22 144 Q64 174 108 154 M212 154 Q256 174 298 144" strokeOpacity="0.55" strokeDasharray="4 4" />
      </g>
    ),
  },

  Itanagar: {
    id: "Itanagar",
    cityLabel: "Arunachal Pradesh",
    monumentName: "Tawang Gompa & Sela Peaks",
    tagline: "Eastern Ridge & Monpa Citadel",
    biome: "himalayan",
    cityKeywords: ["itanagar", "tawang", "ziro", "pasighat", "bomdila", "along", "naharlagun"],
    stateKeywords: ["arunachal pradesh", "arunachal"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path d="M14 232 L84 120 L138 156 L192 88 L254 148 L306 218" strokeOpacity="0.4" />
        <path d="M68 254 L84 166 H236 L252 254 Z M108 166 V118 H212 V166 M96 118 Q160 92 224 118 L194 94 H126 Z" />
        <path d="M160 94 V72 M116 196 H134 M152 196 H170 M188 196 H206" strokeOpacity="0.5" />
      </g>
    ),
  },

  Kohima: {
    id: "Kohima",
    cityLabel: "Nagaland",
    monumentName: "Naga Morung Gable & Japfu Peak",
    tagline: "Horned Timber Eaves & Ridges",
    biome: "northeast",
    cityKeywords: ["kohima", "dimapur", "mokokchung", "tuensang", "wokha"],
    stateKeywords: ["nagaland"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path d="M16 238 L78 152 L160 198 L242 152 L304 238" strokeOpacity="0.35" />
        {/* Traditional crossed-horn Naga Morung pitched roof */}
        <path d="M74 256 V164 H246 V256 M54 176 L160 74 L266 176" />
        <path d="M126 42 L160 74 L194 42 M138 256 V196 H182 V256" />
        <path d="M18 256 H302" />
      </g>
    ),
  },

  Imphal: {
    id: "Imphal",
    cityLabel: "Manipur",
    monumentName: "Kangla Gate & Loktak Horizon",
    tagline: "Sanamahi Gateway & Floating Rings",
    biome: "northeast",
    cityKeywords: ["imphal", "bishnupur", "thoubal", "churachandpur", "ukhrul"],
    stateKeywords: ["manipur"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path d="M18 254 H302 M86 226 V136 H234 V226 M136 226 V176 Q160 152 184 176 V226" />
        {/* Paired stepped Kangla eaves */}
        <path d="M74 136 Q104 114 132 136 L116 96 M188 136 Q216 114 246 136 L204 96" />
        <ellipse cx="104" cy="246" rx="44" ry="8" strokeOpacity="0.45" />
        <ellipse cx="216" cy="252" rx="48" ry="8" strokeOpacity="0.45" />
      </g>
    ),
  },

  Aizawl: {
    id: "Aizawl",
    cityLabel: "Mizoram",
    monumentName: "Lushai Hills & Aizawl Ridges",
    tagline: "Blue Mountain Step Terraces",
    biome: "northeast",
    cityKeywords: ["aizawl", "lunglei", "champhai", "serchhip", "kolasib"],
    stateKeywords: ["mizoram"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path d="M14 236 Q84 128 160 176 Q236 108 306 236" strokeOpacity="0.45" />
        <path d="M46 216 Q160 164 274 216" strokeOpacity="0.35" />
        <path d="M98 162 V106 L160 74 L222 106 V162 M116 134 H140 M180 134 H204 M148 162 V128 H172 V162" />
        <path d="M24 258 H296" strokeOpacity="0.55" />
      </g>
    ),
  },

  Agartala: {
    id: "Agartala",
    cityLabel: "Tripura",
    monumentName: "Neermahal & Ujjayanta Domes",
    tagline: "Rudrasagar Lake Pavilion",
    biome: "northeast",
    cityKeywords: ["agartala", "dharmanagar", "kailashahar", "belonia"],
    stateKeywords: ["tripura"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path d="M18 228 H302 M48 228 V162 H272 V228" />
        <path d="M74 162 C80 124, 114 124, 120 162 M136 162 C142 108, 178 108, 184 162 M200 162 C206 124, 240 124, 246 162" />
        <path d="M160 108 V86 M97 124 V110 M223 124 V110" />
        <path d="M34 246 H286 M56 260 H264" strokeOpacity="0.45" />
      </g>
    ),
  },

  Puducherry: {
    id: "Puducherry",
    cityLabel: "Puducherry",
    monumentName: "Matrimandir Sphere & Promenade",
    tagline: "Auroville Geodesic Orb & Bay Gables",
    biome: "coastal",
    cityKeywords: ["puducherry", "pondicherry", "karaikal", "auroville", "mahe", "yanam"],
    stateKeywords: ["puducherry", "pondicherry"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path
          d="M160 88 A58 58 0 1 1 159.9 88 Z"
          fill="currentColor"
          fillOpacity="0.035"
          stroke="none"
        />
        <circle cx="160" cy="146" r="58" />
        <ellipse cx="160" cy="146" rx="58" ry="20" strokeOpacity="0.4" />
        <ellipse cx="160" cy="146" rx="22" ry="58" strokeOpacity="0.4" />
        <path d="M84 236 L112 204 H208 L236 236 M18 236 H302 M26 254 Q160 242 294 254" strokeOpacity="0.6" />
      </g>
    ),
  },

  PortBlair: {
    id: "PortBlair",
    cityLabel: "Andaman & Nicobar",
    monumentName: "Ross Bay Lighthouse & Emerald Isle",
    tagline: "Archipelago Cliffs & Coral Surf",
    biome: "coastal",
    cityKeywords: ["port blair", "sri vijaya puram", "havelock", "swaraj dweep", "neil island"],
    stateKeywords: ["andaman", "nicobar", "andaman and nicobar"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path d="M18 234 Q96 198 160 226 Q228 202 302 234" strokeOpacity="0.5" />
        <path d="M142 222 L150 96 H170 L178 222 M146 96 H174 M152 96 V80 H168 V96 M148 80 L160 66 L172 80" />
        <path d="M62 222 Q54 176 42 144 M42 144 Q24 138 22 152 M42 144 Q52 126 64 136" strokeOpacity="0.6" />
        <path d="M22 250 Q94 240 162 252 Q232 262 298 248 M40 264 H276" strokeOpacity="0.5" />
      </g>
    ),
  },

  Kavaratti: {
    id: "Kavaratti",
    cityLabel: "Lakshadweep",
    monumentName: "Minicoy Lighthouse & Coral Atoll",
    tagline: "Turquoise Lagoon & Palms",
    biome: "coastal",
    cityKeywords: ["kavaratti", "agatti", "minicoy", "bangaram"],
    stateKeywords: ["lakshadweep"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path d="M136 228 L148 92 H172 L184 228 M142 92 H178 M152 92 V74 H168 V92 M148 74 L160 60 L172 74" />
        <path d="M72 228 Q68 182 54 148 M54 148 Q34 140 30 156 M54 148 Q64 128 78 138" strokeOpacity="0.65" />
        <path d="M248 228 Q252 182 266 148 M266 148 Q286 140 290 156 M266 148 Q256 128 242 138" strokeOpacity="0.65" />
        <path d="M18 244 Q160 228 302 244 M32 260 Q160 248 288 260" strokeOpacity="0.55" />
      </g>
    ),
  },

  Daman: {
    id: "Daman",
    cityLabel: "Daman & Diu · DNH",
    monumentName: "Diu Bastion & Coastal Beacon",
    tagline: "Arabian Sea Fort & Headland",
    biome: "coastal",
    cityKeywords: ["daman", "diu", "silvassa"],
    stateKeywords: ["dadra", "nagar haveli", "daman", "diu"],
    renderBackdropPaths: () => (
      <g {...BG_P}>
        <path d="M36 244 V178 H194 V244 M46 178 V164 H62 V178 M82 178 V164 H98 V178 M118 178 V164 H134 V178" />
        <path d="M204 244 L214 102 H234 L244 244 M210 102 H238 M212 86 L224 72 L236 86 V102 H212 Z" />
        <path d="M18 258 Q160 246 302 258" strokeOpacity="0.5" />
      </g>
    ),
  },

  India: {
    id: "India",
    cityLabel: "India",
    monumentName: "Regional Horizon",
    tagline: "Indian Heritage Skyline",
    biome: "riverine",
    cityKeywords: [],
    renderIconPaths: () => (
      <g {...P}>
        <path d="M10 98 H150 M24 98 V62 H46 V98 M54 98 V44 H106 V98 M62 44 C66 22, 94 22, 98 44 M114 98 V54 H136 V98" />
      </g>
    ),
    renderBackdropPaths: () => (
      <g {...BG_P}>
        {/* Layered hills, stepped ghat horizon & sanctuary pavilion (never mimics India Gate) */}
        <path d="M14 236 Q78 164 148 206 Q218 152 306 228" strokeOpacity="0.35" />
        <path d="M14 264 H306 M46 264 V196 H94 V264 M108 264 V154 L160 112 L212 154 V264 M140 264 V210 H180 V264 M224 264 V184 H274 V264" />
        <path d="M160 112 V88" />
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

function hasToken(haystack: string, keyword: string): boolean {
  if (!haystack || !keyword) return false;
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, "i").test(haystack);
}

const ALL_SPECS = Object.values(CITY_LANDMARKS).filter((spec) => spec.id !== "India");

/**
 * Resolves any Indian city or state name to its authentic regional monument and biome.
 * Checks specific city keywords first (so Agra->Taj Mahal, Darjeeling->Kanchenjunga, etc.),
 * then falls back to State/UT keywords (so Palampur, Himachal Pradesh -> Shimla Himalayas).
 */
export function resolveCityLandmark(cityName?: string, stateName?: string): LandmarkSpec {
  const rawCity = (cityName || "").trim();
  const rawState = (stateName || "").trim();
  const commaParts = rawCity.split(",");
  const cityPart = commaParts[0]?.trim() || rawCity;
  const combinedState = [rawState, commaParts.slice(1).join(" ")].filter(Boolean).join(" ").trim();
  const fullText = [rawCity, rawState].filter(Boolean).join(" ").trim();

  if (!fullText) return CITY_LANDMARKS.Delhi;

  // 1. Specific city match on city segment (longest keyword first to prefer specific over general)
  for (const spec of ALL_SPECS) {
    // Disambiguate rare shared town names across distinct states (e.g. Udaipur, Tripura vs Rajasthan; Bilaspur, HP vs CG)
    if (spec.id === "Udaipur" && hasToken(combinedState, "tripura")) continue;
    if (spec.id === "Raipur" && hasToken(combinedState, "himachal") && hasToken(cityPart, "bilaspur")) continue;

    const sortedKeywords = [...spec.cityKeywords].sort((a, b) => b.length - a.length);
    if (sortedKeywords.some((kw) => hasToken(cityPart, kw))) {
      return spec;
    }
  }

  // 2. State / UT match on state segment or full display text
  const stateHaystack = combinedState || fullText;
  for (const spec of ALL_SPECS) {
    const stateList = spec.stateKeywords || [];
    if (stateList.some((kw) => hasToken(stateHaystack, kw))) {
      return spec;
    }
  }

  // 3. Fallback scan of cityKeywords across full string (handles "New Delhi..." or "Vasco da Gama...")
  for (const spec of ALL_SPECS) {
    if (spec.cityKeywords.some((kw) => hasToken(fullText, kw))) {
      return spec;
    }
  }

  return CITY_LANDMARKS.India;
}

export function LandmarkIcon({
  city,
  stateName,
  stroke = "currentColor",
  strokeWidth = 1.45,
  className = "w-full h-full",
}: {
  city: string;
  stateName?: string;
  stroke?: string;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = resolveCityLandmark(city, stateName);
  return (
    <svg viewBox="0 0 160 112" fill="none" stroke={stroke} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      {spec.renderIconPaths ? (
        spec.renderIconPaths()
      ) : (
        <g transform="translate(8, -2) scale(0.45, 0.39)">{spec.renderBackdropPaths()}</g>
      )}
    </svg>
  );
}

export function MonumentBackdrop({
  city,
  stateName,
  stroke = "currentColor",
  strokeWidth = 1.45,
  className = "w-full h-full",
}: {
  city: string;
  stateName?: string;
  stroke?: string;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = resolveCityLandmark(city, stateName);
  return (
    <svg viewBox="0 0 320 280" fill="none" stroke={stroke} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      {spec.renderBackdropPaths()}
    </svg>
  );
}
