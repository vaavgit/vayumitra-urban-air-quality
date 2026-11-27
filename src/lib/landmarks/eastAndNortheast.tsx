import { BACKDROP_STROKE_PROPS as BG_P, ICON_STROKE_PROPS as P, type LandmarkSpec } from "./types";

export const EAST_NORTHEAST_LANDMARKS: Record<string, LandmarkSpec> = {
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
        <path d="M16 218 L76 124 L116 154 L164 62 L212 136 L252 102 L304 218" />
        <path d="M144 102 L164 114 L182 98 M62 146 L76 156 L92 144" strokeOpacity="0.45" />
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
        <path d="M16 264 H304 M36 236 H284 V250 H36 Z" />
        <path d="M132 250 L118 272 M188 250 L202 272 M160 250 V272" strokeOpacity="0.35" />
        <path d="M44 236 L48 110 H58 L62 236 M258 236 L262 110 H272 L276 236" />
        <path d="M46 156 H60 M47 128 H59 M260 156 H274 M261 128 H273 M53 110 C50 98, 56 98, 53 110 M267 110 C264 98, 270 98, 267 110" />
        <path d="M84 236 V142 H236 V236" />
        <path d="M126 142 V128 H194 V142 M136 236 V178 Q160 144 184 178 V236" />
        <path d="M126 236 V164 Q160 130 194 164 V236" strokeOpacity="0.45" />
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
        <path d="M54 214 V134 Q64 96 76 70 Q88 96 98 134 V214 M76 70 V56" />
        <path d="M116 214 V120 Q136 74 160 36 Q184 74 204 120 V214 M160 36 V20 M148 54 H172" />
        <path d="M222 214 V142 Q232 108 244 84 Q256 108 266 142 V214 M244 84 V70" />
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
        <path d="M116 212 L138 62 H182 L204 212 M146 62 L152 38 H168 L174 62 M160 38 V22" />
        <path d="M126 184 H194 M130 156 H190 M133 128 H187 M136 100 H184 M140 78 H180" strokeOpacity="0.45" />
        <path d="M76 212 V170 L88 142 L100 170 V212 M220 212 V170 L232 142 L244 170 V212" />
        <path d="M144 264 V224 H176 V264" />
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
        <path d="M116 244 V142 Q128 84 148 54 H172 Q192 84 204 142 V244" />
        <ellipse cx="160" cy="48" rx="18" ry="6" />
        <path d="M160 42 V24 M124 166 H196 M128 136 H192 M134 106 H186 M142 78 H178" strokeOpacity="0.45" />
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
        <path d="M138 104 V246 M160 98 V246 M182 104 V246" strokeOpacity="0.4" />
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
};
