"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import AppHeader, { type AccessibilityMode } from "@/components/AppHeader";
import AppFooter from "@/components/AppFooter";
import CityAtmosphere from "@/components/CityAtmosphere";
import CitySearchBar from "@/components/CitySearchBar";
import AQIDashboard from "@/components/AQIDashboard";
import PM25Chart from "@/components/PM25Chart";
import PersonaSelector from "@/components/PersonaSelector";
import PlanCards from "@/components/PlanCards";
import ChatPanel from "@/components/ChatPanel";
import DiurnalWindows from "@/components/DiurnalWindows";
import { useAQData } from "@/hooks/useAQData";
import { usePlan } from "@/hooks/usePlan";
import { useChat } from "@/hooks/useChat";
import { TRANSLATIONS, type Language } from "@/lib/i18n";
import type { GeoLocation, PersonaConfig } from "@/lib/types";

/**
 * Root client view coordinating city search & geolocation, live CPCB NAQI telemetry,
 * persona configuration, personalized Gemini 3.8 Flash action plans, accessibility modes, and Q&A chat.
 */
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
  const [lang, setLang] = useState<Language>("en");
  const [a11yMode, setA11yMode] = useState<AccessibilityMode>("standard");
  const [showChat, setShowChat] = useState(false);
  const [geoMessage, setGeoMessage] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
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

  useEffect(() => {
    void fetchByCity("Delhi");
  }, [fetchByCity]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const q = cityInput.trim();
    if (q.length < 2 || q.toLowerCase() === activeCity.toLowerCase()) {
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/geocode?q=${encodeURIComponent(q)}`, { signal: controller.signal });
        if (!res.ok) return;
        const json = (await res.json()) as { results?: GeoLocation[] };
        setSuggestions(json.results || []);
      } catch (err: unknown) {
        if (typeof err === "object" && err !== null && "name" in err && err.name === "AbortError") return;
        setSuggestions([]);
      }
    }, 300);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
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

  const handleCityInputChange = useCallback((val: string) => {
    setCityInput(val);
    if (val.trim().length < 2) setSuggestions([]);
    setShowSuggestions(true);
  }, []);

  const handleCitySearch = useCallback(
    (selectedSuggestion?: GeoLocation) => {
      setGeoMessage(null);
      setShowSuggestions(false);
      if (selectedSuggestion) {
        setCityInput(selectedSuggestion.name);
        setActiveCity(selectedSuggestion.name);
        void fetchByLocation(selectedSuggestion.latitude, selectedSuggestion.longitude, selectedSuggestion.displayName);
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

  const t = TRANSLATIONS[lang];
  const activeDisplayCity = aqResult?.aqData.location.displayName || activeCity;
  const a11yClass =
    a11yMode === "high-contrast"
      ? "a11y-high-contrast contrast-125"
      : a11yMode === "reduced-motion"
        ? "a11y-reduced-motion"
        : "";

  return (
    <div className={`min-h-screen text-slate-900 relative ${a11yClass}`}>
      <CityAtmosphere
        cityName={activeDisplayCity}
        stateName={aqResult?.aqData.location.state}
        aqi={aqResult?.naqi.aqi}
        category={aqResult?.naqi.category}
        windSpeed={aqResult?.aqData.weather.wind_speed_10m}
      />

      <AppHeader
        t={t}
        lang={lang}
        a11yMode={a11yMode}
        isScrolled={isScrolled}
        hasAQResult={!!aqResult}
        onRefresh={refresh}
        onLanguageChange={setLang}
        onA11yModeChange={setA11yMode}
      />

      {/* HERO SECTION */}
      <div className="relative z-10 pt-1.5 pb-1 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight tracking-tight">
            {t.heroHeadlinePrefix}{" "}
            <span className="text-teal-700">{t.heroHeadlineAccent}</span>
          </h2>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main id="main-content" tabIndex={-1} className="max-w-6xl mx-auto px-4 pb-16 space-y-3.5 relative z-10 focus:outline-none">
        <CitySearchBar
          t={t}
          cityInput={cityInput}
          activeCity={activeCity}
          aqLoading={aqLoading}
          errorMessage={aqError || geoMessage}
          suggestions={suggestions}
          showSuggestions={showSuggestions}
          onCityInputChange={handleCityInputChange}
          onShowSuggestionsChange={setShowSuggestions}
          onQuickCitySelect={handleQuickCity}
          onSearch={handleCitySearch}
          onGeolocate={handleGeolocate}
        />

        {/* Loading Skeleton while first fetch is in-flight */}
        {aqLoading && !aqResult && (
          <div className="max-w-4xl mx-auto space-y-4" role="status" aria-label="Loading live telemetry">
            <div className="glass-card p-6 space-y-4">
              <div className="h-5 w-52 rounded-lg animate-shimmer" />
              <div className="flex flex-col sm:flex-row gap-6 items-center">
                <div className="w-28 h-28 rounded-full animate-shimmer shrink-0" />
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
          <div className="space-y-6">
            <h2 className="sr-only">Live Air Quality Telemetry and Forecast</h2>
            <div className="max-w-4xl mx-auto">
              <AQIDashboard
                cityDisplayName={aqResult.aqData.location.displayName}
                stateName={aqResult.aqData.location.state}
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
            </div>
            <PM25Chart hourly={aqResult.aqData.hourly} windows={aqResult.diurnalWindows} lang={lang} />
            <DiurnalWindows windows={aqResult.diurnalWindows} lang={lang} />
          </div>
        )}

        {/* Step 2: Persona */}
        <section aria-labelledby="step2-heading">
          <div className="flex items-center gap-3 mb-4">
            <div className="step-badge" aria-hidden="true">2</div>
            <h2 id="step2-heading" className="text-base font-bold text-slate-900">
              {t.personaTitle}
            </h2>
          </div>
          <PersonaSelector onSelect={setPersona} selected={persona} onPresetLoad={handlePresetLoad} />
        </section>

        {/* Generate Plan CTA */}
        {persona && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={handleGeneratePlan}
              disabled={planLoading || !activeCity}
              className="relative group bg-slate-900 hover:bg-slate-800 text-white rounded-2xl px-9 py-4 text-base font-bold shadow-lg transition-all hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed hover:-translate-y-0.5 active:scale-95"
              aria-label="Generate personalized air quality action plan"
            >
              {planLoading ? (
                <span className="flex items-center gap-3">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true" />
                  <span>Generating Tailored Plan…</span>
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <span aria-hidden="true">✨</span>
                  <span>{t.genPlanBtn}</span>
                </span>
              )}
            </button>
          </div>
        )}

        {planError && (
          <div className="text-rose-800 text-sm bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 flex items-center gap-2" role="alert">
            <span className="text-rose-600" aria-hidden="true">⚠</span>
            <span>{planError}</span>
          </div>
        )}

        {/* Step 3: Action Plan */}
        <div ref={planSectionRef}>
          {planResult && (
            <section aria-labelledby="step3-heading">
              <div className="flex items-center gap-3 mb-5">
                <div className="step-badge" aria-hidden="true">3</div>
                <div>
                  <h2 id="step3-heading" className="text-base font-bold text-slate-900">
                    {t.planHeading}
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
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
                livePm25={planResult.aqData.current.pm2_5}
                commuteDistanceKm={persona?.commuteDistanceKm ?? 10}
                defaultRoomAreaSqft={Math.round((persona?.homeSizeSqft ?? 500) / (persona?.roomCount ?? 2))}
                lang={lang}
                onReadAloud={handleReadAloud}
                onStopSpeech={handleStopSpeech}
              />
            </section>
          )}
        </div>

        <AppFooter t={t} />
      </main>

      {/* Floating Chat Button */}
      <div className="fixed bottom-5 right-5 z-40">
        <button
          type="button"
          onClick={() => setShowChat((prev) => !prev)}
          className="group flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white rounded-full px-5 py-3.5 shadow-xl font-semibold transition-transform hover:scale-105 active:scale-95"
          aria-label={showChat ? "Close chat assistant" : "Open VayuMitra chat assistant"}
          aria-expanded={showChat}
          aria-haspopup="dialog"
        >
          <span className="text-base" aria-hidden="true">{showChat ? "✕" : "🌿"}</span>
          <span className="text-sm">{showChat ? "Close Chat" : t.chatToggle}</span>
          {!showChat && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />}
        </button>
      </div>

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
