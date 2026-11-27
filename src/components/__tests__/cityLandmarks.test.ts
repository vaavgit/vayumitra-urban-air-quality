import { describe, it, expect } from "vitest";
import { resolveCityLandmark, CITY_LANDMARKS } from "../CityLandmarks";
import { matchIndianStateQuery } from "@/lib/aqi/providers/openMeteo";

describe("Indian City & State Landmark Resolution", () => {
  it("resolves Himachal Pradesh hill stations to Christ Church & Himalayan Ridge, never India Gate", () => {
    for (const query of [
      "Shimla",
      "Shimla, Himachal Pradesh",
      "Manali, Himachal Pradesh",
      "Dharamshala, Himachal Pradesh",
      "Palampur, Himachal Pradesh",
    ]) {
      const spec = resolveCityLandmark(query);
      expect(spec.id).toBe("Shimla");
      expect(spec.id).not.toBe("Delhi");
      expect(spec.biome).toBe("himalayan");
    }
  });

  it("covers all 28 Indian States and 8 Union Territories with bespoke regional landmarks", () => {
    const cases: Array<[string, string | undefined, string]> = [
      ["New Delhi, National Capital Territory of Delhi", undefined, "Delhi"],
      ["Chandigarh, Chandigarh", undefined, "Chandigarh"],
      ["Srinagar, Jammu and Kashmir", undefined, "Srinagar"],
      ["Leh, Ladakh", undefined, "Leh"],
      ["Shimla, Himachal Pradesh", undefined, "Shimla"],
      ["Nainital, Uttarakhand", undefined, "Dehradun"],
      ["Amritsar, Punjab", undefined, "Amritsar"],
      ["Gurugram, Haryana", undefined, "Gurugram"],
      ["Kurukshetra, Haryana", undefined, "Haryana"],
      ["Jaipur, Rajasthan", undefined, "Jaipur"],
      ["Udaipur, Rajasthan", undefined, "Udaipur"],
      ["Agra, Uttar Pradesh", undefined, "Agra"],
      ["Lucknow, Uttar Pradesh", undefined, "Lucknow"],
      ["Varanasi, Uttar Pradesh", undefined, "Varanasi"],
      ["Patna, Bihar", undefined, "Patna"],
      ["Bodh Gaya, Bihar", undefined, "BodhGaya"],
      ["Ranchi, Jharkhand", undefined, "Ranchi"],
      ["Kolkata, West Bengal", undefined, "Kolkata"],
      ["Darjeeling, West Bengal", undefined, "Darjeeling"],
      ["Bhubaneswar, Odisha", undefined, "Bhubaneswar"],
      ["Ahmedabad, Gujarat", undefined, "Ahmedabad"],
      ["Mumbai, Maharashtra", undefined, "Mumbai"],
      ["Pune, Maharashtra", undefined, "Pune"],
      ["Nagpur", "Maharashtra", "Pune"],
      ["Panaji, Goa", undefined, "Goa"],
      ["Bhopal, Madhya Pradesh", undefined, "Bhopal"],
      ["Raipur, Chhattisgarh", undefined, "Raipur"],
      ["Bengaluru, Karnataka", undefined, "Bengaluru"],
      ["Mysuru, Karnataka", undefined, "Hampi"],
      ["Hyderabad, Telangana", undefined, "Hyderabad"],
      ["Warangal, Telangana", undefined, "Warangal"],
      ["Visakhapatnam, Andhra Pradesh", undefined, "Visakhapatnam"],
      ["Chennai, Tamil Nadu", undefined, "Chennai"],
      ["Ooty, Tamil Nadu", undefined, "Ooty"],
      ["Kochi, Kerala", undefined, "Kochi"],
      ["Guwahati, Assam", undefined, "Guwahati"],
      ["Shillong, Meghalaya", undefined, "Shillong"],
      ["Gangtok, Sikkim", undefined, "Gangtok"],
      ["Itanagar, Arunachal Pradesh", undefined, "Itanagar"],
      ["Kohima, Nagaland", undefined, "Kohima"],
      ["Imphal, Manipur", undefined, "Imphal"],
      ["Aizawl, Mizoram", undefined, "Aizawl"],
      ["Agartala, Tripura", undefined, "Agartala"],
      ["Puducherry, Puducherry", undefined, "Puducherry"],
      ["Port Blair, Andaman and Nicobar Islands", undefined, "PortBlair"],
      ["Kavaratti, Lakshadweep", undefined, "Kavaratti"],
      ["Daman, Dadra and Nagar Haveli and Daman and Diu", undefined, "Daman"],
    ];

    for (const [city, state, expectedId] of cases) {
      const spec = resolveCityLandmark(city, state);
      expect(spec.id, `Expected ${city} (${state}) -> ${expectedId}`).toBe(expectedId);
    }

    // Also verify rare cross-state homonym town disambiguation
    expect(resolveCityLandmark("Udaipur", "Tripura").id).toBe("Agartala");
    expect(CITY_LANDMARKS.Shimla.monumentName).toContain("Christ Church");
  });

  it("matches direct state name searches cleanly instead of returning empty or wrong villages", () => {
    expect(matchIndianStateQuery("Himachal Pradesh")?.name).toBe("Shimla");
    expect(matchIndianStateQuery("Sikkim")?.name).toBe("Gangtok");
    expect(matchIndianStateQuery("Goa")?.state).toBe("Goa");
    expect(matchIndianStateQuery("Kerala")?.state).toBe("Kerala");
    expect(matchIndianStateQuery("Ladakh")?.name).toBe("Leh");
  });
});
