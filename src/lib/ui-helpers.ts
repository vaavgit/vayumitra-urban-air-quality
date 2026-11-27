/** AQI category to Tailwind color classes (WCAG AA compliant contrast) */
export function getAQICategoryClasses(category: string): {
  bg: string;
  text: string;
  border: string;
  badge: string;
} {
  switch (category) {
    case "Good":
      return { bg: "bg-green-50", text: "text-green-900", border: "border-green-500", badge: "bg-green-700 text-white" };
    case "Satisfactory":
      return { bg: "bg-lime-50", text: "text-lime-900", border: "border-lime-500", badge: "bg-lime-700 text-white" };
    case "Moderate":
      return { bg: "bg-yellow-50", text: "text-yellow-900", border: "border-yellow-500", badge: "bg-yellow-400 text-gray-950" };
    case "Poor":
      return { bg: "bg-orange-50", text: "text-orange-900", border: "border-orange-500", badge: "bg-orange-700 text-white" };
    case "Very Poor":
      return { bg: "bg-red-50", text: "text-red-900", border: "border-red-500", badge: "bg-red-700 text-white" };
    case "Severe":
      return { bg: "bg-purple-50", text: "text-purple-950", border: "border-purple-600", badge: "bg-purple-800 text-white" };
    default:
      return { bg: "bg-gray-100", text: "text-gray-900", border: "border-gray-400", badge: "bg-gray-700 text-white" };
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
    case "Free": return "bg-green-100 text-green-900 border-green-400";
    case "DIY": return "bg-blue-100 text-blue-900 border-blue-400";
    case "Appliance": return "bg-purple-100 text-purple-900 border-purple-400";
    default: return "bg-gray-100 text-gray-800 border-gray-300";
  }
}

export function getImpactColor(impact: string): string {
  switch (impact) {
    case "High": return "text-red-700 font-bold";
    case "Medium": return "text-orange-700 font-semibold";
    case "Low": return "text-blue-700 font-medium";
    default: return "text-gray-700";
  }
}
