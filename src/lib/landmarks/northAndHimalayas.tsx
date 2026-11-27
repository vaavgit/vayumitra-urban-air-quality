import { BACKDROP_STROKE_PROPS as BG_P, ICON_STROKE_PROPS as P, type LandmarkSpec } from "./types";

export const NORTH_HIMALAYAN_LANDMARKS: Record<string, LandmarkSpec> = {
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
        <path
          d="M14 248 L68 156 L106 186 L160 116 L216 184 L256 146 L306 248 Z"
          fill="currentColor"
          fillOpacity="0.025"
          stroke="none"
        />
        <path d="M14 236 L68 152 L106 184 M214 182 L256 144 L306 234" strokeOpacity="0.55" />
        <path d="M54 176 L68 184 L82 174 M242 166 L256 174 L270 164" strokeOpacity="0.35" />
        <path d="M18 264 H302 M96 264 V178 H224 V264" />
        <path d="M132 178 V88 H188 V178 M136 88 L160 36 L184 88 M160 36 V20" />
        <path d="M130 88 V70 M190 88 V70 M112 178 L132 152 M208 178 L188 152" />
        <circle cx="160" cy="112" r="9" />
        <path d="M160 112 V106 M160 112 L164 115" strokeOpacity="0.65" />
        <path d="M148 164 V142 Q160 128 172 142 V164 M142 264 V212 Q160 186 178 212 V264" />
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
        <path d="M16 188 L72 108 L122 146 L176 74 L232 134 L274 96 L306 188" />
        <path d="M158 104 L176 116 L194 102 M56 132 L72 142 L86 130" strokeOpacity="0.4" />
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
        <path d="M14 236 L78 134 L126 168 L178 86 L236 142 L286 92 L306 154" strokeOpacity="0.45" />
        <path d="M76 254 L94 156 H226 L244 254 Z M108 156 L120 104 H200 L212 156 Z M132 104 V72 H188 V104" />
        <path d="M128 72 L160 54 L192 72 M160 54 V36" />
        <path d="M104 186 H216 M112 134 H208" strokeOpacity="0.45" />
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
        <path d="M148 228 L152 146 H168 L172 228" />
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
        <path d="M78 214 V134 H242 V214 M94 134 V108 H226 V134 M72 134 H248 M90 108 H230" />
        <path d="M122 108 C126 54, 194 54, 198 108 M160 54 V32" />
        <path d="M140 108 C142 74, 178 74, 180 108" strokeOpacity="0.45" />
        <path d="M84 108 C88 86, 108 86, 112 108 M208 108 C212 86, 232 86, 236 108" />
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
        <path d="M58 220 A102 68 0 0 1 262 220" strokeOpacity="0.5" />
        <path d="M112 220 V142 H208 V220 M122 142 C130 96, 190 96, 198 142 M160 96 V76" />
        <path d="M88 184 V220 M232 184 V220 M142 220 V168 H178 V220" />
      </g>
    ),
  },
};
