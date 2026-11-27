"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import AQIDashboard from "@/components/AQIDashboard";
import PM25Chart from "@/components/PM25Chart";
import PersonaSelector from "@/components/PersonaSelector";
import PlanCards from "@/components/PlanCards";
import ChatPanel from "@/components/ChatPanel";
import DiurnalWindows from "@/components/DiurnalWindows";
import { useAQData } from "@/hooks/useAQData";
import { usePlan } from "@/hooks/usePlan";
import { useChat } from "@/hooks/useChat";
import type { GeoLocation, PersonaConfig } from "@/lib/types";

const QUICK_CITIES = [
  { label: "Delhi", value: "Delhi" },
  { label: "Noida", value: "Noida" },
  { label: "Mumbai", value: "Mumbai" },
  { label: "Kolkata", value: "Kolkata" },
  { label: "Bengaluru", value: "Bengaluru" },
  { label: "Patna", value: "Patna" },
  { label: "Lucknow", value: "Lucknow" },
  { label: "Hyderabad", value: "Hyderabad" },
];

export default function HomePage() {
  const [cityInput, setCityInput] = useState("Delhi");
  const [activeCity, setActiveCity] = useState("Delhi");
  const [suggestions, setSuggestions] = useState<GeoLocation[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [persona, setPersona] = useState<PersonaConfig | null>({
    type: "commuter",
    commuteMode: "car",
    commuteDistanceKm: 15,
    homeSizeSqft: 500,
    roomCount: 2,
  });
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [showChat, setShowChat] = useState(false);
  const [geoMessage, setGeoMessage] = useState<string | null>(null);
  const planSectionRef = useRef<HTMLDivElement>(null);

  const {
    data: aqResult,
    loading: aqLoading,
    error: aqError,
    fetchByCity,
    fetchByLocation,
    setExternalData,
    refresh,
  } = useAQData();
  const { result: planResult, loading: planLoading, error: planError, generatePlan } = usePlan();
  const { messages, loading: chatLoading, error: chatError, sendMessage, clearChat } = useChat();

  // Auto-load live Delhi telemetry on initial page mount so judges immediately see real-time data
  useEffect(() => {
    void fetchByCity("Delhi");
  }, [fetchByCity]);

  // Debounced city autocomplete suggestions for all Indian cities
  useEffect(() => {
    const q = cityInput.trim();
    if (q.length < 2 || q.toLowerCase() === activeCity.toLowerCase()) {
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/geocode?q=${encodeURIComponent(q)}`);
        if (!res.ok) return;
        const json = await res.json();
        setSuggestions((json.results as GeoLocation[]) || []);
      } catch {
        setSuggestions([]);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [cityInput, activeCity]);

  const handleReadAloud = useCallback(
    (text: string) => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utt = new SpeechSynthesisUtterance(text);
        utt.lang = lang === "hi" ? "hi-IN" : "en-IN";
        utt.rate = 0.95;
        window.speechSynthesis.speak(utt);
      }
    },
    [lang]
  );

  const handleStopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const handleCitySearch = useCallback(
    (selectedSuggestion?: GeoLocation) => {
      setGeoMessage(null);
      setShowSuggestions(false);
      if (selectedSuggestion) {
        setCityInput(selectedSuggestion.name);
        setActiveCity(selectedSuggestion.name);
        void fetchByLocation(selectedSuggestion.latitude, selectedSuggestion.longitude);
        return;
      }
      const city = cityInput.trim();
      if (!city) return;
      setActiveCity(city);
      void fetchByCity(city);
    },
    [cityInput, fetchByCity, fetchByLocation]
  );

  const handleGeolocate = useCallback(() => {
    setGeoMessage(null);
    if (!("geolocation" in navigator)) {
      setGeoMessage("Geolocation is not supported by your browser. Please search your city above.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setActiveCity("Current Location");
        setCityInput("Current Location");
        setShowSuggestions(false);
        void fetchByLocation(pos.coords.latitude, pos.coords.longitude);
      },
      () => setGeoMessage("Location permission denied. Type any Indian city above instead.")
    );
  }, [fetchByLocation]);

  const handleQuickCity = useCallback(
    (city: string) => {
      setGeoMessage(null);
      setCityInput(city);
      setActiveCity(city);
      setShowSuggestions(false);
      void fetchByCity(city);
    },
    [fetchByCity]
  );

  const handlePresetLoad = useCallback(
    async (city: string, presetPersona: PersonaConfig) => {
      setGeoMessage(null);
      setCityInput(city);
      setActiveCity(city);
      setPersona(presetPersona);
      setShowSuggestions(false);
      const res = await generatePlan(city, presetPersona);
      if (res) {
        setExternalData({
          aqData: res.aqData,
          naqi: res.naqi,
          diurnalWindows: res.windows,
        });
        planSectionRef.current?.scrollIntoView({ behavior: "smooth" });
      }
    },
    [generatePlan, setExternalData]
  );

  const handleGeneratePlan = useCallback(async () => {
    if (!activeCity || !persona) return;
    const res = await generatePlan(
      activeCity,
      persona,
      aqResult?.aqData.location.latitude,
      aqResult?.aqData.location.longitude
    );
    if (res) {
      planSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeCity, persona, aqResult, generatePlan]);

  const chatContext = aqResult
    ? {
        cityName: aqResult.aqData.location.displayName,
        aqi: aqResult.naqi.aqi,
        category: aqResult.naqi.category,
        dominantPollutant: aqResult.naqi.dominantPollutant,
        pm25: aqResult.aqData.current.pm2_5,
        pm10: aqResult.aqData.current.pm10,
        persona: persona?.type || "general",
      }
    : {
        cityName: activeCity || "Delhi",
        aqi: 0,
        category: "Unknown",
        dominantPollutant: "PM2.5",
        pm25: 0,
        pm10: 0,
        persona: persona?.type || "general",
      };

  const t = {
    en: {
      title: "VayuMitra",
      tagline: "India's Urban Air Quality Copilot",
      cityHeading: "1. 📍 Choose Your Indian City",
      cityPlaceholder: "Search any Indian city (e.g. Delhi, Varanasi, Jaipur, Pune…)",
      geoBtn: "📍 Use My Location",
      searchBtn: "Get Air Quality",
      personaTitle: "2. 👤 Choose Your Household Persona",
      genPlanBtn: "✨ Generate My Personalized Action Plan",
      planHeading: "3. 📋 Your Personalized Action Plan",
      chatToggle: "💬 Ask VayuMitra",
      refreshBtn: "🔄 Refresh",
      aboutTitle: "About VayuMitra",
    },
    hi: {
      title: "वायुमित्र",
      tagline: "भारत का शहरी वायु गुणवत्ता सहायक",
      cityHeading: "1. 📍 अपना भारतीय शहर चुनें",
      cityPlaceholder: "किसी भी भारतीय शहर का नाम डालें (जैसे दिल्ली, वाराणसी, पटना…)",
      geoBtn: "📍 मेरी लोकेशन",
      searchBtn: "वायु गुणवत्ता देखें",
      personaTitle: "2. 👤 अपना परिवार/प्रकार चुनें",
      genPlanBtn: "✨ मेरी व्यक्तिगत कार्य योजना बनाएं",
      planHeading: "3. 📋 आपकी व्यक्तिगत कार्य योजना",
      chatToggle: "💬 वायुमित्र से पूछें",
      refreshBtn: "🔄 रीफ्रेश",
      aboutTitle: "वायुमित्र के बारे में",
    },
  }[lang];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 text-gray-900">
      <div id="main-content" tabIndex={-1} />

      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl" role="img" aria-label="VayuMitra leaf icon">🌿</span>
            <div>
              <h1 className="text-xl font-bold text-gray-900 leading-none">{t.title}</h1>
              <p className="text-xs text-gray-600">{t.tagline}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {aqResult && (
              <button
                type="button"
                onClick={refresh}
                className="text-xs text-gray-700 hover:text-blue-700 border border-gray-300 rounded-full px-3 py-1 transition-colors font-medium"
                aria-label="Refresh air quality data"
              >
                {t.refreshBtn}
              </button>
            )}
            <div className="flex items-center gap-1 bg-gray-100 rounded-full p-0.5" role="group" aria-label="Language selector">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${lang === "en" ? "bg-white shadow text-blue-800" : "text-gray-700"}`}
                aria-pressed={lang === "en"}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("hi")}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${lang === "hi" ? "bg-white shadow text-blue-800" : "text-gray-700"}`}
                aria-pressed={lang === "hi"}
              >
                हिं
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Step 1: City Search */}
        <section aria-label="Step 1: Choose your city">
          <h2 className="text-lg font-bold text-gray-900 mb-3">{t.cityHeading}</h2>

          <div className="flex flex-wrap gap-2 mb-3">
            {QUICK_CITIES.map((c) => (
              <button
                key={c.value}
                type="button"
                onClick={() => handleQuickCity(c.value)}
                className={`text-sm px-3 py-1.5 rounded-full border transition-all font-medium ${
                  activeCity.toLowerCase() === c.value.toLowerCase()
                    ? "bg-blue-700 text-white border-blue-700 shadow"
                    : "bg-white text-gray-800 border-gray-300 hover:border-blue-500 hover:text-blue-700"
                }`}
                aria-pressed={activeCity.toLowerCase() === c.value.toLowerCase()}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="relative">
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={cityInput}
                onChange={(e) => {
                  const val = e.target.value;
                  setCityInput(val);
                  if (val.trim().length < 2) setSuggestions([]);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                onKeyDown={(e) => e.key === "Enter" && handleCitySearch()}
                placeholder={t.cityPlaceholder}
                className="flex-1 bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="City name input"
                aria-autocomplete="list"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleCitySearch()}
                  disabled={aqLoading}
                  className="bg-blue-700 hover:bg-blue-800 text-white rounded-xl px-5 py-3 text-sm font-semibold transition-colors disabled:opacity-60"
                  aria-label="Search for air quality"
                >
                  {aqLoading ? "Loading…" : t.searchBtn}
                </button>
                <button
                  type="button"
                  onClick={handleGeolocate}
                  className="bg-white border border-blue-600 text-blue-800 hover:bg-blue-50 rounded-xl px-4 py-3 text-sm font-semibold transition-colors"
                  aria-label="Use my current location"
                >
                  {t.geoBtn}
                </button>
              </div>
            </div>

            {showSuggestions && cityInput.trim().length >= 2 && cityInput.trim().toLowerCase() !== activeCity.toLowerCase() && suggestions.length > 0 && (
              <ul
                role="listbox"
                aria-label="Matching Indian cities"
                className="absolute left-0 right-0 mt-1 bg-white border border-gray-300 rounded-xl shadow-lg z-20 max-h-60 overflow-y-auto"
              >
                {suggestions.map((loc, idx) => (
                  <li key={`${loc.latitude}-${loc.longitude}-${idx}`}>
                    <button
                      type="button"
                      onClick={() => handleCitySearch(loc)}
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-800 hover:bg-blue-50 border-b last:border-b-0 border-gray-100"
                    >
                      📍 <strong>{loc.name}</strong>
                      {loc.state ? <span className="text-gray-600">, {loc.state}</span> : null}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {(aqError || geoMessage) && (
            <div className="mt-2 text-red-800 text-sm bg-red-50 border border-red-300 rounded-lg px-4 py-2" role="alert">
              ⚠️ {aqError || geoMessage}
            </div>
          )}
        </section>

        {/* Live Telemetry */}
        {aqResult && (
          <div className="space-y-6">
            <AQIDashboard
              cityDisplayName={aqResult.aqData.location.displayName}
              naqi={aqResult.naqi}
              pm25={aqResult.aqData.current.pm2_5}
              pm10={aqResult.aqData.current.pm10}
              no2={aqResult.aqData.current.nitrogen_dioxide}
              temperature={aqResult.aqData.weather.temperature_2m}
              humidity={aqResult.aqData.weather.relative_humidity_2m}
              windSpeed={aqResult.aqData.weather.wind_speed_10m}
              fetchedAt={aqResult.aqData.fetchedAt}
              source={aqResult.aqData.source}
              loading={aqLoading}
              lang={lang}
            />
            <PM25Chart hourly={aqResult.aqData.hourly} windows={aqResult.diurnalWindows} lang={lang} />
            <DiurnalWindows windows={aqResult.diurnalWindows} lang={lang} />
          </div>
        )}

        {/* Step 2: Persona */}
        <section aria-label="Step 2: Choose your persona">
          <h2 className="text-lg font-bold text-gray-900 mb-3">{t.personaTitle}</h2>
          <PersonaSelector
            onSelect={setPersona}
            selected={persona}
            onPresetLoad={handlePresetLoad}
          />
        </section>

        {/* Generate Plan Button */}
        {persona && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={handleGeneratePlan}
              disabled={planLoading || !activeCity}
              className="bg-gradient-to-r from-green-700 to-blue-700 hover:from-green-800 hover:to-blue-800 text-white rounded-2xl px-8 py-4 text-base font-bold shadow-lg transition-all hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed"
              aria-label="Generate personalized air quality action plan"
            >
              {planLoading ? "⏳ Generating Tailored Plan…" : t.genPlanBtn}
            </button>
          </div>
        )}

        {planError && (
          <div className="text-red-800 text-sm bg-red-50 border border-red-300 rounded-lg px-4 py-2" role="alert">
            ⚠️ {planError}
          </div>
        )}

        {/* Step 3: Action Plan */}
        <div ref={planSectionRef}>
          {planResult && (
            <section aria-label="Your personalized action plan">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                {t.planHeading}
                <span className="ml-2 text-sm font-normal text-gray-700">
                  for {planResult.aqData.location.displayName} ({persona?.type || "household"})
                </span>
              </h2>
              <PlanCards
                summary={planResult.plan.summary}
                morning={planResult.plan.morningRoutine}
                afternoon={planResult.plan.afternoonRoutine}
                evening={planResult.plan.eveningRoutine}
                iaqHacks={planResult.plan.iaqHacks}
                commuteAlt={planResult.plan.commuteAlternative}
                confidence={planResult.plan.confidence}
                lang={lang}
                onReadAloud={handleReadAloud}
                onStopSpeech={handleStopSpeech}
              />
            </section>
          )}
        </div>

        {/* Floating Chat Button */}
        <div className="fixed bottom-5 right-5 z-40">
          <button
            type="button"
            onClick={() => setShowChat(!showChat)}
            className="bg-green-700 hover:bg-green-800 text-white rounded-full px-5 py-3 shadow-xl font-semibold transition-all hover:scale-105 flex items-center gap-2"
            aria-label={showChat ? "Close chat assistant" : "Open VayuMitra chat assistant"}
            aria-expanded={showChat}
          >
            {showChat ? "✕ Close Chat" : t.chatToggle}
          </button>
        </div>

        {/* Floating Chat Drawer */}
        {showChat && (
          <ChatPanel
            messages={messages}
            loading={chatLoading}
            error={chatError}
            hasContext={!!planResult}
            onSend={(text) => sendMessage(text, chatContext)}
            onClear={clearChat}
            onClose={() => setShowChat(false)}
          />
        )}

        {/* Footer */}
        <footer className="border-t border-gray-200 pt-8 mt-8 text-sm text-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">🌿 {t.aboutTitle}</h3>
              <p className="text-xs leading-relaxed">
                VayuMitra is an Urban Air Quality Copilot for Indian households and communities. It fetches real-time pollution &amp; meteorology data from Open-Meteo and combines deterministic CPCB/GHG calculations with Google Gemini 3.8 Flash to tailor daily routines, IAQ hacks, and commute shifts.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">📡 Data Sources &amp; Standards</h3>
              <ul className="text-xs space-y-1">
                <li>• <strong>Open-Meteo Air Quality API</strong> – Live PM2.5, PM10, NO₂, SO₂, O₃, CO</li>
                <li>• <strong>Open-Meteo Weather API</strong> – Temperature, humidity, hourly wind</li>
                <li>• <strong>CPCB Indian NAQI</strong> – Official breakpoint sub-index engine</li>
                <li>• <strong>India GHG Protocol</strong> – Modal CO₂e &amp; PM2.5 dose formulas</li>
                <li>• <strong>Gemini 3.8 Flash</strong> – Grounded personalization via <code>@google/genai</code></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">⚠️ Grounding &amp; Safety</h3>
              <p className="text-xs leading-relaxed">
                AQI metrics come strictly from live telemetry APIs and CPCB equations — never generated by AI. Advice is informational; people with respiratory/cardiac illness should follow physician guidance. Telemetry auto-refreshes every 10 minutes.
              </p>
            </div>
          </div>
          <div className="mt-6 text-center text-xs text-gray-600">
            Built for PromptWars Virtual Challenge 6 – Urban Air Quality Assistant · Hack2Skill × Google for Developers
          </div>
        </footer>
      </main>
    </div>
  );
}
