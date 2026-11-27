/**
 * Diurnal Window Finder
 * Scans upcoming 48h hourly forecast (Asia/Kolkata) to find optimal
 * windows for outdoor activity and ventilation based on PM2.5 levels.
 */

import type { DiurnalWindow, HourlyAQ } from "./types";

function extractISTHour(isoTime: string): number {
  const match = isoTime.match(/T(\d{2}):/);
  if (match) return Number(match[1]);
  const d = new Date(isoTime);
  return Number.isNaN(d.getTime()) ? 0 : d.getUTCHours();
}

function formatHour12(hour24: number): string {
  const h = ((hour24 % 24) + 24) % 24;
  if (h === 0) return "12:00 am";
  if (h === 12) return "12:00 pm";
  return h > 12 ? `${h - 12}:00 pm` : `${h}:00 am`;
}

function currentISTHourKey(now: Date = new Date()): string {
  // Shift UTC by +5h30m cleanly without locale ambiguity
  const istMs = now.getTime() + 5.5 * 60 * 60 * 1000;
  return new Date(istMs).toISOString().slice(0, 13); // "YYYY-MM-DDTHH"
}

function getDayLabel(isoTime: string, now: Date): string {
  const istMs = now.getTime() + 5.5 * 60 * 60 * 1000;
  const todayDate = new Date(istMs).toISOString().slice(0, 10);
  const tomorrowDate = new Date(istMs + 86_400_000).toISOString().slice(0, 10);
  const isoDate = isoTime.slice(0, 10);
  if (isoDate === todayDate) return "Today";
  if (isoDate === tomorrowDate) return "Tomorrow";
  return isoDate;
}

function getWindowQuality(avgPM25: number): "Good" | "Fair" | "Poor" {
  if (avgPM25 <= 30) return "Good";
  if (avgPM25 <= 60) return "Fair";
  return "Poor";
}

/**
 * Scans up to 48 upcoming hourly IST air quality samples to find top 3 non-overlapping
 * clean-air windows sorted by lowest PM2.5 and strongest wind dispersion.
 */
export function findDiurnalWindows(
  hourly: HourlyAQ,
  windowLengthHours: number = 2,
  now: Date = new Date()
): DiurnalWindow[] {
  const { time, pm2_5, wind_speed_10m } = hourly;
  if (!time || time.length === 0) return [];

  const maxIdx = Math.min(time.length, 48);

  // Skip hours already elapsed today if future hours exist in the series
  const nowKey = currentISTHourKey(now);
  const firstFutureIdx = time.findIndex((t, idx) => idx < maxIdx && t.slice(0, 13) >= nowKey);
  const minStartIdx =
    firstFutureIdx >= 0 && firstFutureIdx <= maxIdx - windowLengthHours
      ? firstFutureIdx
      : 0;

  const windows: Array<{
    startIdx: number;
    avgPM25: number;
    avgWind: number;
  }> = [];

  for (let i = minStartIdx; i <= maxIdx - windowLengthHours; i++) {
    const slice = pm2_5.slice(i, i + windowLengthHours);
    if (slice.some((v) => v === null || v === undefined || Number.isNaN(v))) continue;
    const avg = slice.reduce((s, v) => s + v, 0) / slice.length;

    let avgWind = 0;
    if (wind_speed_10m && wind_speed_10m.length >= i + windowLengthHours) {
      const windSlice = wind_speed_10m.slice(i, i + windowLengthHours);
      avgWind = windSlice.reduce((s, v) => s + (v ?? 0), 0) / windSlice.length;
    }

    windows.push({ startIdx: i, avgPM25: avg, avgWind });
  }

  // Sort by avgPM25 ascending, tie-break with higher wind speed
  windows.sort((a, b) => a.avgPM25 - b.avgPM25 || b.avgWind - a.avgWind);

  // Pick top 3 non-overlapping windows
  const selected: typeof windows = [];
  for (const w of windows) {
    if (selected.length >= 3) break;
    const overlaps = selected.some((s) => Math.abs(s.startIdx - w.startIdx) < windowLengthHours);
    if (!overlaps) selected.push(w);
  }

  return selected.map((w) => {
    const startISO = time[w.startIdx];
    const startHour = extractISTHour(startISO);
    const endHour = (startHour + windowLengthHours) % 24;
    const quality = getWindowQuality(w.avgPM25);

    let label = "Outdoor Activity Window";
    if (quality === "Good") label = "✅ Ideal Outdoor / Ventilation Window";
    else if (quality === "Fair") label = "⚠️ Fair – Sensitive groups use mask";
    else label = "🚫 Poor – Avoid outdoor; keep windows closed";

    return {
      startHour,
      endHour,
      dayLabel: getDayLabel(startISO, now),
      startIndex: w.startIdx,
      endIndex: Math.min(w.startIdx + windowLengthHours, maxIdx - 1),
      startIST: formatHour12(startHour),
      endIST: formatHour12(endHour),
      avgPM25: Math.round(w.avgPM25 * 10) / 10,
      avgWindSpeed: Math.round(w.avgWind * 10) / 10,
      quality,
      label,
    };
  });
}
