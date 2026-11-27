import { BACKDROP_STROKE_PROPS as BG_P, ICON_STROKE_PROPS as P, type LandmarkSpec } from "./types";

export const SOUTH_ISLAND_LANDMARKS: Record<string, LandmarkSpec> = {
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
        <path d="M88 220 V136 H232 V220 M112 136 L124 96 H196 L208 136 M128 96 L138 66 H182 L192 96 M140 66 C146 42, 174 42, 180 66 M160 42 V28" />
        <path d="M108 220 V156 M134 220 V156 M160 220 V156 M186 220 V156 M212 220 V156" strokeOpacity="0.65" />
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
        <path d="M68 246 V98 H94 V246 M104 246 V106 H122 V246 M198 246 V106 H216 V246 M226 246 V98 H252 V246" />
        <path d="M44 98 H276 M54 84 H266 M66 84 V70 H254 V84" />
        <path d="M114 70 C130 42, 190 42, 206 70 M142 70 C150 52, 170 52, 178 70" />
        <path d="M122 146 H198 M122 162 H198 M81 116 V228 M239 116 V228" strokeOpacity="0.45" />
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
        <path d="M108 148 L118 76 H134 L144 148 M112 76 H140 M118 76 V62 H134 V76 M114 62 L126 48 L138 62" />
        <path d="M148 64 L184 52 M148 72 L184 82" strokeOpacity="0.45" strokeDasharray="3 4" />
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
        <path d="M224 236 L256 122 L296 174 M256 122 L210 88 M210 88 L266 146 M210 88 L194 176 L248 164 Z" strokeOpacity="0.7" />
        <path d="M44 226 Q118 252 198 218 L178 242 Q122 256 64 240 Z" />
        <path d="M72 228 C78 166, 156 162, 168 224" />
        <path d="M98 180 V228 M124 178 V226 M148 184 V226" strokeOpacity="0.45" />
        <path d="M42 236 Q38 176 28 134 M28 134 Q10 126 8 142 M28 134 Q38 114 52 126 M28 134 Q16 112 10 122" strokeOpacity="0.65" />
        <path d="M16 254 Q94 244 166 256 Q238 266 304 252 M36 266 H276" strokeOpacity="0.5" />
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
        <path d="M14 236 Q78 164 148 206 Q218 152 306 228" strokeOpacity="0.35" />
        <path d="M14 264 H306 M46 264 V196 H94 V264 M108 264 V154 L160 112 L212 154 V264 M140 264 V210 H180 V264 M224 264 V184 H274 V264" />
        <path d="M160 112 V88" />
      </g>
    ),
  },
};
