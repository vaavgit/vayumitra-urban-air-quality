import { describe, it, expect } from "vitest";
import { findDiurnalWindows } from "@/lib/aqi/diurnalWindow";
import type { HourlyAQ } from "@/lib/aqi/types";

const FIXED_NOW = new Date("2026-11-27T00:00:00+05:30");

function makeHourly(pm25Values: number[], windValues?: number[]): HourlyAQ {
  const times = pm25Values.map((_, i) => {
    const day = 27 + Math.floor(i / 24);
    const hr = String(i % 24).padStart(2, "0");
    return `2026-11-${day}T${hr}:00`;
  });
  return {
    time: times,
    pm2_5: pm25Values,
    pm10: pm25Values.map((v) => v * 1.5),
    us_aqi: pm25Values.map((v) => Math.round(v * 2)),
    nitrogen_dioxide: pm25Values.map((v) => v * 0.3),
    ozone: pm25Values.map((v) => v * 0.5),
    wind_speed_10m: windValues ?? pm25Values.map(() => 6),
  };
}

describe("Diurnal Window Finder", () => {
  it("returns top 3 non-overlapping windows", () => {
    const vals = Array(48).fill(100);
    vals[0] = 10; vals[1] = 10;
    vals[8] = 15; vals[9] = 15;
    vals[16] = 12; vals[17] = 12;
    const hourly = makeHourly(vals);
    const windows = findDiurnalWindows(hourly, 2, FIXED_NOW);
    expect(windows.length).toBe(3);
  });

  it("ranks windows with lowest PM2.5 first and populates wind speed", () => {
    const vals = Array(48).fill(80);
    const winds = Array(48).fill(4);
    vals[0] = 5; vals[1] = 5; winds[0] = 12; winds[1] = 14;
    vals[8] = 20; vals[9] = 20;
    vals[16] = 35; vals[17] = 35;
    const hourly = makeHourly(vals, winds);
    const windows = findDiurnalWindows(hourly, 2, FIXED_NOW);
    expect(windows[0].avgPM25).toBeLessThan(windows[1].avgPM25);
    expect(windows[1].avgPM25).toBeLessThan(windows[2].avgPM25);
    expect(windows[0].avgWindSpeed).toBe(13);
    expect(windows[0].startIST).toBe("12:00 am");
    expect(windows[0].endIST).toBe("2:00 am");
  });

  it("skips past hours relative to current IST time", () => {
    const vals = Array(48).fill(120);
    vals[2] = 5; vals[3] = 5; // 2-4 AM (already passed relative to midday)
    vals[14] = 25; vals[15] = 25; // 2-4 PM (upcoming)
    const middayIST = new Date("2026-11-27T12:00:00+05:30");
    const windows = findDiurnalWindows(makeHourly(vals), 2, middayIST);
    expect(windows[0].startHour).toBe(14);
    expect(windows[0].startIST).toBe("2:00 pm");
    expect(windows[0].endIST).toBe("4:00 pm");
  });

  it("returns Good quality for PM2.5 <= 30", () => {
    const vals = Array(48).fill(80);
    vals[0] = 10; vals[1] = 10;
    const windows = findDiurnalWindows(makeHourly(vals), 2, FIXED_NOW);
    expect(windows[0].quality).toBe("Good");
  });

  it("returns Fair quality for PM2.5 31-60", () => {
    const vals = Array(48).fill(80);
    vals[0] = 40; vals[1] = 40;
    const windows = findDiurnalWindows(makeHourly(vals), 2, FIXED_NOW);
    expect(windows[0].quality).toBe("Fair");
  });

  it("returns Poor quality for PM2.5 > 60", () => {
    const vals = Array(48).fill(80);
    const windows = findDiurnalWindows(makeHourly(vals), 2, FIXED_NOW);
    expect(windows[0].quality).toBe("Poor");
  });

  it("returns empty array for empty input", () => {
    const hourly: HourlyAQ = { time: [], pm2_5: [], pm10: [], us_aqi: [], nitrogen_dioxide: [], ozone: [] };
    const windows = findDiurnalWindows(hourly);
    expect(windows).toHaveLength(0);
  });

  it("ensures returned windows do not overlap", () => {
    const vals = Array(48).fill(80);
    vals[0] = 10; vals[1] = 10;
    vals[3] = 11; vals[4] = 11;
    vals[10] = 20; vals[11] = 20;
    const windows = findDiurnalWindows(makeHourly(vals), 2, FIXED_NOW);
    expect(windows.length).toBe(3);
    for (let i = 0; i < windows.length - 1; i++) {
      for (let j = i + 1; j < windows.length; j++) {
        expect(Math.abs((windows[i].startIndex ?? 0) - (windows[j].startIndex ?? 0))).toBeGreaterThanOrEqual(2);
      }
    }
  });
});
