export type Language = "en" | "hi";

export interface UIStrings {
  title: string;
  tagline: string;
  heroHeadlinePrefix: string;
  heroHeadlineAccent: string;
  heroSubtitle: string;
  cityPlaceholder: string;
  geoBtn: string;
  searchBtn: string;
  personaTitle: string;
  genPlanBtn: string;
  planHeading: string;
  chatToggle: string;
  refreshBtn: string;
  aboutTitle: string;
  sourcesTitle: string;
  groundingTitle: string;
}

/**
 * Localized UI copy for VayuMitra supporting English (`en`) and Hindi (`hi`).
 */
export const TRANSLATIONS: Record<Language, UIStrings> = {
  en: {
    title: "VayuMitra",
    tagline: "India's Urban Air Quality Copilot",
    heroHeadlinePrefix: "Breathe Smarter,",
    heroHeadlineAccent: "Live Better",
    heroSubtitle:
      "Real-time air quality intelligence for Indian households, framed by live city weather & personalized Gemini 3.8 Flash routines.",
    cityPlaceholder: "Search any Indian city (e.g. Delhi, Varanasi, Jaipur, Pune…)",
    geoBtn: "Use My Location",
    searchBtn: "Get Air Quality",
    personaTitle: "Choose Your Household Persona",
    genPlanBtn: "Generate My Personalized Action Plan",
    planHeading: "Your Personalized Action Plan",
    chatToggle: "Ask VayuMitra",
    refreshBtn: "Refresh",
    aboutTitle: "About VayuMitra",
    sourcesTitle: "Data Sources & Standards",
    groundingTitle: "Grounding & Safety",
  },
  hi: {
    title: "वायुमित्र",
    tagline: "भारत का शहरी वायु गुणवत्ता सहायक",
    heroHeadlinePrefix: "स्वच्छ सांस लें,",
    heroHeadlineAccent: "बेहतर जिएं",
    heroSubtitle:
      "भारतीय परिवारों के लिए लाइव वायु गुणवत्ता विश्लेषण। Gemini 3.8 Flash और CPCB NAQI विज्ञान पर आधारित कम-उत्सर्जन दैनिक योजना।",
    cityPlaceholder: "किसी भी भारतीय शहर का नाम डालें (जैसे दिल्ली, वाराणसी, पटना…)",
    geoBtn: "मेरी लोकेशन",
    searchBtn: "वायु गुणवत्ता देखें",
    personaTitle: "अपना परिवार/प्रकार चुनें",
    genPlanBtn: "मेरी व्यक्तिगत कार्य योजना बनाएं",
    planHeading: "आपकी व्यक्तिगत कार्य योजना",
    chatToggle: "वायुमित्र से पूछें",
    refreshBtn: "रीफ्रेश",
    aboutTitle: "वायुमित्र के बारे में",
    sourcesTitle: "डेटा स्रोत और मानक",
    groundingTitle: "सटीकता और सुरक्षा",
  },
};
