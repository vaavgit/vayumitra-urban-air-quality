import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import AppHeader from "@/components/AppHeader";
import AppFooter from "@/components/AppFooter";
import AQIDashboard from "@/components/AQIDashboard";
import PM25Chart from "@/components/PM25Chart";
import DiurnalWindows from "@/components/DiurnalWindows";
import PersonaSelector from "@/components/PersonaSelector";
import PlanCards from "@/components/PlanCards";
import ChatPanel from "@/components/ChatPanel";
import CityAtmosphere from "@/components/CityAtmosphere";
import { TRANSLATIONS } from "@/lib/i18n";
import { calculateCPCBNAQI } from "@/lib/aqi/cpcbNaqi";
import { buildDeterministicPlan } from "@/lib/aqi/deterministicPlan";
import { calculateImpact } from "@/lib/aqi/impactCalculator";
import type { DiurnalWindow, HourlyAQ, PersonaConfig } from "@/lib/types";

const SAMPLE_NAQI = calculateCPCBNAQI({ pm2_5: 145, pm10: 210, no2: 48, o3: 32, so2: 12, co: 1.4 });
const SAMPLE_WINDOWS: DiurnalWindow[] = [
  {
    startHour: 13,
    endHour: 15,
    dayLabel: "Today",
    startIndex: 2,
    endIndex: 4,
    startIST: "1:00 pm",
    endIST: "3:00 pm",
    avgPM25: 42.5,
    avgWindSpeed: 9.4,
    quality: "Fair",
    label: "⚠️ Fair – Sensitive groups use mask",
  },
];
const SAMPLE_HOURLY: HourlyAQ = {
  time: Array.from({ length: 48 }, (_, i) => `2026-11-${i < 24 ? "27" : "28"}T${String(i % 24).padStart(2, "0")}:00`),
  pm2_5: Array.from({ length: 48 }, (_, i) => (i === 2 || i === 3 ? 42 : 120)),
  pm10: Array(48).fill(200),
  us_aqi: Array(48).fill(180),
  nitrogen_dioxide: Array(48).fill(45),
  ozone: Array(48).fill(35),
  wind_speed_10m: Array(48).fill(8.5),
};
const SAMPLE_PERSONA: PersonaConfig = {
  type: "commuter",
  commuteMode: "car",
  commuteDistanceKm: 15,
  homeSizeSqft: 500,
  roomCount: 2,
};

describe("Tier 3: Component Rendering & WCAG Twin Verification", () => {
  it("renders AppHeader with banner landmark, language switcher, and accessibility mode select", () => {
    render(
      <AppHeader
        t={TRANSLATIONS.en}
        lang="en"
        a11yMode="standard"
        isScrolled={false}
        hasAQResult={true}
        onRefresh={vi.fn()}
        onLanguageChange={vi.fn()}
        onA11yModeChange={vi.fn()}
      />
    );
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByLabelText("Accessibility display mode")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Refresh air quality data" })).toBeInTheDocument();
  });

  it("renders AQIDashboard with CPCB NAQI gauge, thermal inversion pill, and .sr-only twin", () => {
    render(
      <AQIDashboard
        cityDisplayName="Delhi, National Capital Territory of Delhi"
        stateName="Delhi"
        naqi={SAMPLE_NAQI}
        pm25={145}
        pm10={210}
        no2={48}
        temperature={22}
        humidity={78}
        windSpeed={4.2}
        fetchedAt="27/11/2026, 7:30 pm"
        source="Open-Meteo"
        lang="en"
      />
    );
    expect(screen.getByLabelText("Live AQI Dashboard")).toBeInTheDocument();
    expect(screen.getAllByText(/High Smog Trap Risk/i).length).toBeGreaterThanOrEqual(2);
    const srTwin = screen.getByLabelText("Air quality numerical summary");
    expect(srTwin).toHaveClass("sr-only");
    expect(srTwin.textContent).toContain("CPCB NAQI");
  });

  it("renders PM25Chart alongside structured .sr-only forecast twin list", () => {
    render(<PM25Chart hourly={SAMPLE_HOURLY} windows={SAMPLE_WINDOWS} lang="en" />);
    expect(screen.getByLabelText("48-hour PM2.5 trend chart")).toBeInTheDocument();
    const srSummary = screen.getByLabelText("48-hour PM2.5 forecast summary");
    expect(srSummary).toHaveClass("sr-only");
    expect(srSummary.textContent).toContain("48-hour peak PM2.5");
  });

  it("renders DiurnalWindows cards cleanly", () => {
    render(<DiurnalWindows windows={SAMPLE_WINDOWS} lang="en" />);
    expect(screen.getByLabelText("Clean Air Windows")).toBeInTheDocument();
    expect(screen.getByText(/1:00 pm – 3:00 pm/)).toBeInTheDocument();
  });

  it("renders PersonaSelector with 4 household roles and 4 evaluator presets", () => {
    render(<PersonaSelector onSelect={vi.fn()} selected={SAMPLE_PERSONA} onPresetLoad={vi.fn()} />);
    expect(screen.getByRole("button", { name: /Delhi Commuter/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Select persona: Senior/i })).toBeInTheDocument();
  });

  it("renders PlanCards with routine tabs, 8-mode transit table, CADR calculator, and IAQ hacks", () => {
    const impact = calculateImpact(SAMPLE_PERSONA, 145);
    const plan = buildDeterministicPlan({
      naqi: SAMPLE_NAQI,
      windows: SAMPLE_WINDOWS,
      impact,
      persona: SAMPLE_PERSONA,
      cityName: "Delhi",
    });

    render(
      <PlanCards
        summary={plan.summary}
        morning={plan.morningRoutine}
        afternoon={plan.afternoonRoutine}
        evening={plan.eveningRoutine}
        iaqHacks={plan.iaqHacks}
        commuteAlt={plan.commuteAlternative}
        confidence="ai"
        livePm25={145}
        commuteDistanceKm={15}
        defaultRoomAreaSqft={250}
        onReadAloud={vi.fn()}
        onStopSpeech={vi.fn()}
      />
    );
    expect(screen.getByRole("tablist", { name: "Daily routine time of day" })).toBeInTheDocument();
    expect(screen.getByText(/Interactive Room CADR & Clearance Calculator/i)).toBeInTheDocument();
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getAllByText(/Metro \/ Suburban Rail/).length).toBeGreaterThanOrEqual(2);
  });

  it("renders ChatPanel as an accessible modal dialog with speaker labels", () => {
    render(
      <ChatPanel
        messages={[{ role: "assistant", content: "Namaste!", timestamp: "2026-11-27T12:00:00Z" }]}
        loading={false}
        error={null}
        hasContext={true}
        onSend={vi.fn()}
        onClear={vi.fn()}
        onClose={vi.fn()}
      />
    );
    expect(screen.getByRole("dialog", { name: "AI Chat Assistant" })).toHaveAttribute("aria-modal", "true");
    expect(screen.getByText("VayuMitra:")).toHaveClass("sr-only");
  });

  it("renders CityAtmosphere across Clean and Severe AQI themes plus AppFooter", () => {
    const { rerender } = render(<CityAtmosphere cityName="Shimla" stateName="Himachal Pradesh" aqi={35} category="Good" windSpeed={14} />);
    rerender(<CityAtmosphere cityName="Delhi" stateName="Delhi" aqi={420} category="Severe" windSpeed={3} />);
    render(<AppFooter t={TRANSLATIONS.en} />);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
});
