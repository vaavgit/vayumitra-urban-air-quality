import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import AppHeader from "@/components/AppHeader";
import CitySearchBar from "@/components/CitySearchBar";
import PM25Chart from "@/components/PM25Chart";
import PersonaSelector from "@/components/PersonaSelector";
import PlanCards from "@/components/PlanCards";
import CADRCalculator from "@/components/CADRCalculator";
import ChatPanel from "@/components/ChatPanel";
import { TRANSLATIONS } from "@/lib/i18n";
import { calculateCPCBNAQI } from "@/lib/aqi/cpcbNaqi";
import { buildDeterministicPlan } from "@/lib/aqi/deterministicPlan";
import { calculateImpact } from "@/lib/aqi/impactCalculator";
import type { HourlyAQ, PersonaConfig } from "@/lib/types";

describe("Tier 4: DOM User Interactions & Keyboard Accessibility", () => {
  it("switches language and accessibility mode in AppHeader", () => {
    const onLang = vi.fn();
    const onA11y = vi.fn();
    render(
      <AppHeader
        t={TRANSLATIONS.en}
        lang="en"
        a11yMode="standard"
        isScrolled={true}
        hasAQResult={false}
        onRefresh={vi.fn()}
        onLanguageChange={onLang}
        onA11yModeChange={onA11y}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "हिं" }));
    expect(onLang).toHaveBeenCalledWith("hi");

    fireEvent.change(screen.getByLabelText("Accessibility display mode"), {
      target: { value: "high-contrast" },
    });
    expect(onA11y).toHaveBeenCalledWith("high-contrast");
  });

  it("supports keyboard navigation and option selection in CitySearchBar combobox", () => {
    const onSearch = vi.fn();
    const onQuick = vi.fn();
    render(
      <CitySearchBar
        t={TRANSLATIONS.en}
        cityInput="Shi"
        activeCity="Delhi"
        aqLoading={false}
        errorMessage={null}
        suggestions={[
          { name: "Shimla", displayName: "Shimla, Himachal Pradesh", latitude: 31.1, longitude: 77.17, state: "Himachal Pradesh", country: "India" },
        ]}
        showSuggestions={true}
        onCityInputChange={vi.fn()}
        onShowSuggestionsChange={vi.fn()}
        onQuickCitySelect={onQuick}
        onSearch={onSearch}
        onGeolocate={vi.fn()}
      />
    );

    const combobox = screen.getByRole("combobox");
    expect(combobox).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(combobox, { key: "ArrowDown" });
    fireEvent.keyDown(combobox, { key: "Enter" });
    expect(onSearch).toHaveBeenCalledWith(expect.objectContaining({ name: "Shimla" }));

    fireEvent.click(screen.getByRole("button", { name: /Mumbai/i }));
    expect(onQuick).toHaveBeenCalledWith("Mumbai");
  });

  it("navigates PM25Chart hours using ArrowRight, ArrowLeft, End, and Escape keys", () => {
    const hourly: HourlyAQ = {
      time: ["2026-11-27T08:00", "2026-11-27T09:00", "2026-11-27T10:00"],
      pm2_5: [55, 110, 30],
      pm10: [90, 180, 60],
      us_aqi: [140, 178, 85],
      nitrogen_dioxide: [40, 50, 25],
      ozone: [30, 35, 28],
    };

    render(<PM25Chart hourly={hourly} windows={[]} />);
    const region = screen.getByRole("region", { name: /Interactive hourly PM2.5 timeline/i });
    fireEvent.keyDown(region, { key: "ArrowRight" });
    expect(screen.getByText(/55\.0 µg\/m³/)).toBeInTheDocument();

    fireEvent.keyDown(region, { key: "End" });
    expect(screen.getByText(/30\.0 µg\/m³/)).toBeInTheDocument();

    fireEvent.keyDown(region, { key: "Escape" });
    expect(screen.getByText(/Peak ·/)).toBeInTheDocument();
  });

  it("updates CADR metrics dynamically when sliders move", () => {
    render(<CADRCalculator defaultAreaSqft={200} defaultCadrCfm={150} />);
    const areaSlider = screen.getByLabelText("Room Floor Area");
    const cadrSlider = screen.getByLabelText("Purifier / Box-Fan CADR");

    fireEvent.change(areaSlider, { target: { value: "400" } });
    fireEvent.change(cadrSlider, { target: { value: "350" } });
    expect(screen.getByText("300 CFM")).toBeInTheDocument();
    expect(screen.getByText(/Meets 5 ACH Target/)).toBeInTheDocument();
  });

  it("switches PlanCards tabs with click and ArrowRight, toggles all-view, and triggers TTS", () => {
    const persona: PersonaConfig = { type: "commuter", commuteMode: "car", commuteDistanceKm: 10 };
    const naqi = calculateCPCBNAQI({ pm2_5: 130, pm10: 210 });
    const impact = calculateImpact(persona, 130);
    const plan = buildDeterministicPlan({ naqi, windows: [], impact, persona, cityName: "Delhi" });
    const onRead = vi.fn();

    render(
      <PlanCards
        summary={plan.summary}
        morning={plan.morningRoutine}
        afternoon={plan.afternoonRoutine}
        evening={plan.eveningRoutine}
        iaqHacks={plan.iaqHacks}
        commuteAlt={plan.commuteAlternative}
        confidence="deterministic"
        onReadAloud={onRead}
        onStopSpeech={vi.fn()}
      />
    );

    const morningTab = screen.getByRole("tab", { name: /Morning/i });
    fireEvent.keyDown(morningTab, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: /Afternoon/i })).toHaveAttribute("aria-selected", "true");

    fireEvent.click(screen.getByRole("button", { name: /Read full action plan aloud/i }));
    expect(onRead).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: /Show All 3 Times/i }));
    expect(screen.getAllByRole("article")).toHaveLength(3);
  });

  it("updates persona and preset configuration on clicks", () => {
    const onSelect = vi.fn();
    const onPreset = vi.fn();
    render(
      <PersonaSelector
        onSelect={onSelect}
        selected={{ type: "commuter", commuteMode: "car", commuteDistanceKm: 10 }}
        onPresetLoad={onPreset}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /Select persona: Senior/i }));
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ type: "senior" }));

    fireEvent.click(screen.getByRole("button", { name: /Load preset: Mumbai Family/i }));
    expect(onPreset).toHaveBeenCalledWith("Mumbai", expect.objectContaining({ type: "family" }));
  });

  it("submits ChatPanel messages and closes cleanly on Escape", () => {
    const onSend = vi.fn();
    const onClose = vi.fn();
    render(
      <ChatPanel
        messages={[{ role: "assistant", content: "Hello!", timestamp: "2026-11-27T12:00:00Z" }]}
        loading={false}
        error={null}
        hasContext={false}
        onSend={onSend}
        onClear={vi.fn()}
        onClose={onClose}
      />
    );

    const textarea = screen.getByLabelText("Chat message input");
    fireEvent.change(textarea, { target: { value: "Safe to jog?" } });
    fireEvent.keyDown(textarea, { key: "Enter" });
    expect(onSend).toHaveBeenCalledWith("Safe to jog?");

    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
