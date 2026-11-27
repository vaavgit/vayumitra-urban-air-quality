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
  { label: "Delhi",     value: "Delhi" },
  { label: "Noida",     value: "Noida" },
  { label: "Mumbai",    value: "Mumbai" },
  { label: "Kolkata",   value: "Kolkata" },
  { label: "Bengaluru", value: "Bengaluru" },
  { label: "Patna",     value: "Patna" },
  { label: "Lucknow",   value: "Lucknow" },
  { label: "Hyderabad", value: "Hyderabad" },
];

export default function HomePage() {
  const [cityInput, setCityInput]             = useState("Delhi");
  const [activeCity, setActiveCity]           = useState("Delhi");
  const [suggestions, setSuggestions]         = useState<GeoLocation[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [persona, setPersona]                 = useState<PersonaConfig | null>({
    type: "commuter",
    commuteMode: "car",
    commuteDistanceKm: 15,
    homeSizeSqft: 500,
    roomCount: 2,
  });
  const [lang, setLang]             = useState<"en" | "hi">("en");
  const [showChat, setShowChat]     = useState(false);
  const [geoMessage, setGeoMessage] = useState<string | null>(null);
  const planSectionRef = useRef<HTMLDivElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);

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

  // Auto-load live Delhi telemetry on initial page mount
  useEffect(() => {
    void fetchByCity("Delhi");
  }, [fetchByCity]);

  // Dismiss autocomplete when clicking outside search bar
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  // Debounced city autocomplete suggestions for Indian cities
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
      heroHeadlinePrefix: "Breathe Smarter,",
      heroHeadlineAccent: "Live Better",
      heroSubtitle:
        "Real-time air quality intelligence for Indian households. Personalized low-emission routines powered by Gemini 3.8 Flash + CPCB NAQI physics.",
      cityHeading: "Choose Your Indian City",
      cityPlaceholder: "Search any Indian city (e.g. Delhi, Varanasi, Jaipur, Pune…)",
      geoBtn: "📍 Use My Location",
      searchBtn: "Get Air Quality",
      personaTitle: "Choose Your Household Persona",
      genPlanBtn: "✨ Generate My Personalized Action Plan",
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
      cityHeading: "अपना भारतीय शहर चुनें",
      cityPlaceholder: "किसी भी भारतीय शहर का नाम डालें (जैसे दिल्ली, वाराणसी, पटना…)",
      geoBtn: "📍 मेरी लोकेशन",
      searchBtn: "वायु गुणवत्ता देखें",
      personaTitle: "अपना परिवार/प्रकार चुनें",
      genPlanBtn: "✨ मेरी व्यक्तिगत कार्य योजना बनाएं",
      planHeading: "आपकी व्यक्तिगत कार्य योजना",
      chatToggle: "वायुमित्र से पूछें",
      refreshBtn: "रीफ्रेश",
      aboutTitle: "वायुमित्र के बारे में",
      sourcesTitle: "डेटा स्रोत और मानक",
      groundingTitle: "सटीकता और सुरक्षा",
    },
  }[lang];

  return (
    <div className="min-h-screen text-gray-100" style={{ background: "linear-gradient(135deg, #0a0f1e 0%, #0d1b2a 50%, #0a0f1e 100%)" }}>
      <div id="main-content" tabIndex={-1} />

      {/* Background decorative orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="orb w-96 h-96 top-0 left-1/4" style={{ background: "#3b82f6" }} />
        <div className="orb w-80 h-80 top-1/3 right-0" style={{ background: "#10b981" }} />
        <div className="orb w-64 h-64 bottom-1/4 left-0" style={{ background: "#8b5cf6" }} />
      </div>

      {/* HEADER */}
      <header
        className="sticky top-0 z-30 border-b border-white/10"
        style={{ background: "rgba(10,15,30,0.88)", backdropFilter: "blur(20px)" }}
      >
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-2xl animate-float inline-block shrink-0" role="img" aria-label="VayuMitra leaf icon">🌿</span>
            <div className="min-w-0">
              <h1 className="text-lg font-extrabold gradient-text leading-none tracking-tight">{t.title}</h1>
              <p className="text-[11px] text-gray-400 mt-0.5 truncate">{t.tagline}</p>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 ml-2 bg-green-500/10 border border-green-500/25 px-2.5 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-[10px] text-green-300 font-medium">Live Telemetry</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {aqResult && (
              <button
                type="button"
                onClick={refresh}
                className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white border border-white/15 hover:border-white/30 rounded-full px-3 py-1.5 transition-all hover:bg-white/10 font-medium"
                aria-label="Refresh air quality data"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                {t.refreshBtn}
              </button>
            )}

            <div className="flex items-center gap-0.5 bg-white/5 border border-white/10 rounded-full p-0.5" role="group" aria-label="Language selector">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${lang === "en" ? "bg-blue-600 text-white shadow" : "text-gray-400 hover:text-gray-200"}`}
                aria-pressed={lang === "en"}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("hi")}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${lang === "hi" ? "bg-blue-600 text-white shadow" : "text-gray-400 hover:text-gray-200"}`}
                aria-pressed={lang === "hi"}
              >
                हिं
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <div className="relative pt-10 pb-8 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/25 rounded-full px-4 py-1.5 text-xs text-blue-200 font-medium mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Hack2Skill × Google PromptWars — Challenge 6
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-3 leading-tight tracking-tight">
            {t.heroHeadlinePrefix}{" "}
            <span className="gradient-text">{t.heroHeadlineAccent}</span>
          </h2>
          <p className="text-gray-300 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            {t.heroSubtitle}
          </p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="max-w-6xl mx-auto px-4 pb-16 space-y-8 relative z-10">
        {/* Step 1: City Search */}
        <section aria-label="Step 1: Choose your city">
          <div className="flex items-center gap-3 mb-4">
            <div className="step-badge">1</div>
            <h2 className="text-base font-bold text-white">{t.cityHeading}</h2>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {QUICK_CITIES.map((c) => (
              <button
                key={c.value}
                type="button"
                onClick={() => handleQuickCity(c.value)}
                className={`text-sm px-4 py-2 rounded-xl border font-medium transition-all hover:scale-105 active:scale-95 ${
                  activeCity.toLowerCase() === c.value.toLowerCase()
                    ? "bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-500/25"
                    : "bg-white/5 text-gray-200 border-white/10 hover:bg-white/10 hover:border-white/25"
                }`}
                aria-pressed={activeCity.toLowerCase() === c.value.toLowerCase()}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="relative" ref={searchBoxRef}>
            <div className="flex flex-col sm:flex-row gap-2 search-glow rounded-2xl">
              <div className="relative flex-1">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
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
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleCitySearch();
                    if (e.key === "Escape") setShowSuggestions(false);
                  }}
                  placeholder={t.cityPlaceholder}
                  className="w-full bg-white/5 border border-white/15 text-white placeholder-gray-400 rounded-2xl pl-10 pr-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/60 focus:bg-white/10 transition-all"
                  aria-label="City name input"
                  aria-autocomplete="list"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleCitySearch()}
                  disabled={aqLoading}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white rounded-2xl px-6 py-3.5 text-sm font-bold transition-all hover:shadow-lg hover:shadow-blue-500/25 disabled:opacity-60 active:scale-95 whitespace-nowrap"
                  aria-label="Search for air quality"
                >
                  {aqLoading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Loading…
                    </span>
                  ) : t.searchBtn}
                </button>
                <button
                  type="button"
                  onClick={handleGeolocate}
                  className="bg-white/5 border border-white/15 hover:bg-white/10 text-gray-200 hover:text-white rounded-2xl px-4 py-3.5 text-sm font-semibold transition-all hover:border-white/30 active:scale-95 whitespace-nowrap"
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
                className="absolute left-0 right-0 mt-2 border border-white/15 rounded-2xl shadow-2xl z-20 max-h-60 overflow-y-auto"
                style={{ background: "rgba(15,23,42,0.97)", backdropFilter: "blur(16px)" }}
              >
                {suggestions.map((loc, idx) => (
                  <li key={`${loc.latitude}-${loc.longitude}-${idx}`}>
                    <button
                      type="button"
                      onClick={() => handleCitySearch(loc)}
                      className="w-full text-left px-4 py-3 text-sm text-gray-200 hover:bg-white/10 border-b last:border-b-0 border-white/5 transition-colors flex items-center gap-2"
                    >
                      <span className="text-gray-400">📍</span>
                      <strong className="text-white">{loc.name}</strong>
                      {loc.state ? <span className="text-gray-400">, {loc.state}</span> : null}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {(aqError || geoMessage) && (
            <div className="mt-3 text-red-200 text-sm bg-red-500/15 border border-red-500/30 rounded-xl px-4 py-3 flex items-center gap-2" role="alert">
              <span className="text-red-400">⚠</span>
              {aqError || geoMessage}
            </div>
          )}
        </section>

        {/* Loading Skeleton while first fetch is in-flight */}
        {aqLoading && !aqResult && (
          <div className="space-y-4" aria-label="Loading live telemetry">
            <div className="glass-card p-6 space-y-4">
              <div className="h-5 w-52 rounded-lg animate-shimmer" />
              <div className="flex flex-col sm:flex-row gap-6 items-center">
                <div className="w-36 h-36 rounded-full animate-shimmer shrink-0" />
                <div className="flex-1 w-full space-y-3">
                  <div className="h-4 w-3/4 rounded animate-shimmer" />
                  <div className="h-4 w-1/2 rounded animate-shimmer" />
                  <div className="h-8 w-full rounded-xl animate-shimmer" />
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[0, 1, 2, 3].map((k) => (
                  <div key={k} className="h-20 rounded-xl animate-shimmer" />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Live Telemetry */}
        {aqResult && (
          <div className="space-y-4">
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
          <div className="flex items-center gap-3 mb-4">
            <div className="step-badge">2</div>
            <h2 className="text-base font-bold text-white">{t.personaTitle}</h2>
          </div>
          <PersonaSelector
            onSelect={setPersona}
            selected={persona}
            onPresetLoad={handlePresetLoad}
          />
        </section>

        {/* Generate Plan CTA */}
        {persona && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={handleGeneratePlan}
              disabled={planLoading || !activeCity}
              className="relative group bg-gradient-to-r from-green-600 via-teal-600 to-blue-600 hover:from-green-500 hover:via-teal-500 hover:to-blue-500 text-white rounded-2xl px-10 py-4 text-base font-bold shadow-lg transition-all hover:shadow-2xl hover:shadow-teal-500/25 disabled:opacity-60 disabled:cursor-not-allowed hover:scale-105 active:scale-100"
              aria-label="Generate personalized air quality action plan"
            >
              {planLoading ? (
                <span className="flex items-center gap-3">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating Tailored Plan…
                </span>
              ) : (
                <span>{t.genPlanBtn}</span>
              )}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-500 to-blue-500 blur-xl opacity-0 group-hover:opacity-30 transition-opacity -z-10" />
            </button>
          </div>
        )}

        {planError && (
          <div className="text-red-200 text-sm bg-red-500/15 border border-red-500/30 rounded-xl px-4 py-3 flex items-center gap-2" role="alert">
            <span className="text-red-400">⚠</span>
            {planError}
          </div>
        )}

        {/* Step 3: Action Plan */}
        <div ref={planSectionRef}>
          {planResult && (
            <section aria-label="Your personalized action plan">
              <div className="flex items-center gap-3 mb-5">
                <div className="step-badge">3</div>
                <div>
                  <h2 className="text-base font-bold text-white">{t.planHeading}</h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    for {planResult.aqData.location.displayName} · {persona?.type || "household"} profile
                  </p>
                </div>
              </div>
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

        {/* Footer */}
        <footer className="border-t border-white/10 pt-10 mt-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-white mb-3 flex items-center gap-2 text-sm">
                <span className="text-lg">🌿</span> {t.aboutTitle}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                VayuMitra is an Urban Air Quality Copilot for Indian households and communities. It fetches real-time pollution &amp; meteorology data from Open-Meteo and combines deterministic CPCB/GHG calculations with Google Gemini 3.8 Flash to tailor daily routines, IAQ hacks, and commute shifts.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-white mb-3 flex items-center gap-2 text-sm">
                <span className="text-lg">📡</span> {t.sourcesTitle}
              </h3>
              <ul className="text-xs text-gray-400 space-y-1.5">
                <li className="flex items-start gap-1.5"><span className="text-blue-400 mt-0.5">•</span><span><strong className="text-gray-200">Open-Meteo Air Quality API</strong> – Live PM2.5, PM10, NO₂, SO₂, O₃, CO</span></li>
                <li className="flex items-start gap-1.5"><span className="text-blue-400 mt-0.5">•</span><span><strong className="text-gray-200">Open-Meteo Weather API</strong> – Temperature, humidity, hourly wind</span></li>
                <li className="flex items-start gap-1.5"><span className="text-blue-400 mt-0.5">•</span><span><strong className="text-gray-200">CPCB Indian NAQI</strong> – Official breakpoint sub-index engine</span></li>
                <li className="flex items-start gap-1.5"><span className="text-blue-400 mt-0.5">•</span><span><strong className="text-gray-200">India GHG Protocol</strong> – Modal CO₂e &amp; PM2.5 dose formulas</span></li>
                <li className="flex items-start gap-1.5"><span className="text-blue-400 mt-0.5">•</span><span><strong className="text-gray-200">Gemini 3.8 Flash</strong> – Grounded personalization via <code className="text-emerald-300">@google/genai</code></span></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-3 flex items-center gap-2 text-sm">
                <span className="text-lg">⚠️</span> {t.groundingTitle}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                AQI metrics come strictly from live telemetry APIs and CPCB equations — never generated by AI. Advice is informational; people with respiratory/cardiac illness should follow physician guidance. Telemetry auto-refreshes every 10 minutes.
              </p>
            </div>
          </div>
          <div className="text-center text-xs text-gray-500 border-t border-white/10 pt-5">
            Built for <span className="text-gray-300">PromptWars Virtual Challenge 6</span> – Urban Air Quality Assistant ·{" "}
            <span className="text-gray-300">Hack2Skill × Google for Developers</span>
          </div>
        </footer>
      </main>

      {/* Floating Chat Button */}
      <div className="fixed bottom-5 right-5 z-40">
        <button
          type="button"
          onClick={() => setShowChat(!showChat)}
          className="group relative flex items-center gap-2 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-500 hover:to-teal-500 text-white rounded-full px-5 py-3.5 shadow-2xl font-semibold transition-all hover:scale-105 active:scale-95"
          aria-label={showChat ? "Close chat assistant" : "Open VayuMitra chat assistant"}
          aria-expanded={showChat}
          style={{ boxShadow: "0 0 24px rgba(16,185,129,0.4)" }}
        >
          <span className="text-lg">{showChat ? "✕" : "🌿"}</span>
          <span className="text-sm">{showChat ? "Close Chat" : t.chatToggle}</span>
          {!showChat && <span className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />}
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
    </div>
  );
}
