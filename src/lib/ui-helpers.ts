/** AQI category to Tailwind color classes (WCAG AA compliant contrast) */
export function getAQICategoryClasses(category: string): {
  bg: string;
  text: string;
  border: string;
  badge: string;
} {
  switch (category) {
    case "Good":
      return { bg: "bg-green-950/40", text: "text-green-200", border: "border-green-500/50", badge: "bg-green-600 text-white" };
    case "Satisfactory":
      return { bg: "bg-lime-950/40", text: "text-lime-200", border: "border-lime-500/50", badge: "bg-lime-600 text-white" };
    case "Moderate":
      return { bg: "bg-yellow-950/40", text: "text-yellow-200", border: "border-yellow-500/50", badge: "bg-yellow-400 text-gray-950" };
    case "Poor":
      return { bg: "bg-orange-950/40", text: "text-orange-200", border: "border-orange-500/50", badge: "bg-orange-600 text-white" };
    case "Very Poor":
      return { bg: "bg-red-950/40", text: "text-red-200", border: "border-red-500/50", badge: "bg-red-600 text-white" };
    case "Severe":
      return { bg: "bg-purple-950/40", text: "text-purple-200", border: "border-purple-500/50", badge: "bg-purple-600 text-white" };
    default:
      return { bg: "bg-slate-900", text: "text-gray-200", border: "border-slate-700", badge: "bg-slate-700 text-white" };
  }
}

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

export function getCostTierColor(tier: string): string {
  switch (tier) {
    case "Free": return "bg-emerald-500/15 text-emerald-300 border-emerald-500/35";
    case "DIY": return "bg-sky-500/15 text-sky-300 border-sky-500/35";
    case "Appliance": return "bg-violet-500/15 text-violet-300 border-violet-500/35";
    default: return "bg-white/10 text-gray-200 border-white/20";
  }
}

export function getImpactColor(impact: string): string {
  switch (impact) {
    case "High": return "text-rose-400 font-bold";
    case "Medium": return "text-amber-300 font-semibold";
    case "Low": return "text-sky-300 font-medium";
    default: return "text-gray-300";
  }
}
