/** Returns WCAG AA-compliant light-theme Tailwind classes for a CPCB AQI category. */
export function getAQICategoryClasses(category: string): {
  bg: string;
  text: string;
  border: string;
  badge: string;
} {
  switch (category) {
    case "Good":
      return { bg: "bg-emerald-50/90", text: "text-emerald-900", border: "border-emerald-200", badge: "bg-emerald-600 text-white" };
    case "Satisfactory":
      return { bg: "bg-lime-50/90", text: "text-lime-900", border: "border-lime-200", badge: "bg-lime-600 text-white" };
    case "Moderate":
      return { bg: "bg-amber-50/90", text: "text-amber-900", border: "border-amber-200", badge: "bg-amber-500 text-slate-950" };
    case "Poor":
      return { bg: "bg-orange-50/90", text: "text-orange-950", border: "border-orange-200", badge: "bg-orange-600 text-white" };
    case "Very Poor":
      return { bg: "bg-rose-50/90", text: "text-rose-950", border: "border-rose-200", badge: "bg-rose-600 text-white" };
    case "Severe":
      return { bg: "bg-purple-50/90", text: "text-purple-950", border: "border-purple-200", badge: "bg-purple-700 text-white" };
    default:
      return { bg: "bg-slate-50", text: "text-slate-900", border: "border-slate-200", badge: "bg-slate-700 text-white" };
  }
}

/** Returns a semantic color/alert emoji pairing for a CPCB AQI category. */
export function getAQIEmoji(category: string): string {
  switch (category) {
    case "Good": return "🟢";
    case "Satisfactory": return "🟡";
    case "Moderate": return "🟠";
    case "Poor": return "🔴";
    case "Very Poor": return "🟣";
    case "Severe": return "⛔";
    default: return "⚪";
  }
}

/** Returns Tailwind badge classes for an IAQ intervention cost tier (`Free`, `DIY`, `Appliance`). */
export function getCostTierColor(tier: string): string {
  switch (tier) {
    case "Free": return "bg-emerald-50 text-emerald-800 border-emerald-200";
    case "DIY": return "bg-sky-50 text-sky-800 border-sky-200";
    case "Appliance": return "bg-violet-50 text-violet-800 border-violet-200";
    default: return "bg-slate-100 text-slate-700 border-slate-200";
  }
}

/** Returns WCAG AA-compliant text color classes for IAQ intervention impact priority levels. */
export function getImpactColor(impact: string): string {
  switch (impact) {
    case "High": return "text-rose-700 font-bold";
    case "Medium": return "text-amber-700 font-semibold";
    case "Low": return "text-sky-700 font-medium";
    default: return "text-slate-600";
  }
}
