import { describe, it, expect } from "vitest";
import {
  getAQICategoryClasses,
  getAQIEmoji,
  getCostTierColor,
  getImpactColor,
} from "@/lib/ui-helpers";

describe("getAQICategoryClasses", () => {
  it.each([
    ["Good", "bg-emerald-50/90", "text-emerald-900", "border-emerald-200", "bg-emerald-600 text-white"],
    ["Satisfactory", "bg-lime-50/90", "text-lime-900", "border-lime-200", "bg-lime-600 text-white"],
    ["Moderate", "bg-amber-50/90", "text-amber-900", "border-amber-200", "bg-amber-500 text-slate-950"],
    ["Poor", "bg-orange-50/90", "text-orange-950", "border-orange-200", "bg-orange-600 text-white"],
    ["Very Poor", "bg-rose-50/90", "text-rose-950", "border-rose-200", "bg-rose-600 text-white"],
    ["Severe", "bg-purple-50/90", "text-purple-950", "border-purple-200", "bg-purple-700 text-white"],
  ])("returns correct classes for %s", (category, bg, text, border, badge) => {
    const cls = getAQICategoryClasses(category);
    expect(cls.bg).toBe(bg);
    expect(cls.text).toBe(text);
    expect(cls.border).toBe(border);
    expect(cls.badge).toBe(badge);
  });

  it("returns default slate classes for unknown category", () => {
    const cls = getAQICategoryClasses("Unknown");
    expect(cls.bg).toBe("bg-slate-50");
    expect(cls.text).toBe("text-slate-900");
    expect(cls.border).toBe("border-slate-200");
    expect(cls.badge).toBe("bg-slate-700 text-white");
  });
});

describe("getAQIEmoji", () => {
  it.each([
    ["Good", "🟢"],
    ["Satisfactory", "🟡"],
    ["Moderate", "🟠"],
    ["Poor", "🔴"],
    ["Very Poor", "🟣"],
    ["Severe", "⛔"],
  ])("returns correct emoji for %s", (category, emoji) => {
    expect(getAQIEmoji(category)).toBe(emoji);
  });

  it("returns white circle for unknown category", () => {
    expect(getAQIEmoji("Unknown")).toBe("⚪");
  });
});

describe("getCostTierColor", () => {
  it("returns emerald classes for Free tier", () => {
    expect(getCostTierColor("Free")).toContain("emerald");
  });

  it("returns sky classes for DIY tier", () => {
    expect(getCostTierColor("DIY")).toContain("sky");
  });

  it("returns violet classes for Appliance tier", () => {
    expect(getCostTierColor("Appliance")).toContain("violet");
  });

  it("returns slate classes for unknown tier", () => {
    expect(getCostTierColor("Other")).toContain("slate");
  });
});

describe("getImpactColor", () => {
  it("returns rose bold for High impact", () => {
    const cls = getImpactColor("High");
    expect(cls).toContain("rose");
    expect(cls).toContain("bold");
  });

  it("returns amber semibold for Medium impact", () => {
    const cls = getImpactColor("Medium");
    expect(cls).toContain("amber");
    expect(cls).toContain("semibold");
  });

  it("returns sky medium for Low impact", () => {
    const cls = getImpactColor("Low");
    expect(cls).toContain("sky");
    expect(cls).toContain("medium");
  });

  it("returns slate for unknown impact", () => {
    expect(getImpactColor("Unknown")).toContain("slate");
  });
});
