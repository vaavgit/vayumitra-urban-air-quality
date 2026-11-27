import { BACKDROP_STROKE_PROPS as BG_P, ICON_STROKE_PROPS as P, type LandmarkSpec } from "./types";

export const WEST_CENTRAL_LANDMARKS: Record<string, LandmarkSpec> = {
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
        <path d="M40 264 V134 H96 V264 M224 264 V134 H280 V264" />
        <path d="M36 134 H100 M220 134 H284 M44 134 V120 H56 V134 M68 134 V120 H80 V134 M240 134 V120 H252 V134 M264 134 V120 H276 V134" />
        <path d="M96 264 V124 H224 V264" />
        <path d="M84 124 L112 84 H208 L236 124 Z" />
        <path d="M128 264 V186 Q160 148 192 186 V264" />
        <path d="M160 186 V264 M142 204 H146 M174 204 H178 M142 224 H146 M174 224 H178" strokeOpacity="0.45" />
        <path d="M122 104 V124 M148 104 V124 M172 104 V124 M198 104 V124" strokeOpacity="0.5" />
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
        <path d="M88 214 A72 72 0 0 1 232 214 H88 Z" />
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
        <path d="M96 246 V122 H224 V246 M108 122 V84 Q160 44 212 84 V122 M160 54 V34" />
        <path d="M138 246 V196 A22 22 0 0 1 182 196 V246 M112 162 V142 H130 V162 M190 162 V142 H208 V162" />
        <circle cx="160" cy="96" r="10" strokeOpacity="0.65" />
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
        <path d="M64 224 C64 84, 256 84, 256 224" />
        <path d="M140 120 V96 H180 V120 M160 96 V52 M144 76 H176 M148 64 H172 M152 54 H168" />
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
        <path d="M18 148 H84 Q160 132 236 148 H302" />
        <path d="M48 148 L40 242 M272 148 L280 242" strokeOpacity="0.6" />
        <path d="M88 148 V244 M112 144 V246 M136 140 V248 M160 138 V248 M184 140 V248 M208 144 V246 M232 148 V244" strokeOpacity="0.55" />
        <path d="M16 254 Q88 242 160 256 Q232 266 304 252" />
        <path d="M46 148 V102 M34 126 Q46 104 58 126 M274 148 V102 M262 126 Q274 104 286 126" strokeOpacity="0.6" />
      </g>
    ),
  },
};
