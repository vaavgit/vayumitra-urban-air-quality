import { describe, it, expect } from "vitest";
import { calculateCPCBNAQI } from "@/lib/aqi/cpcbNaqi";

describe("calculateCPCBNAQI – edge cases", () => {
  it("clamps AQI to 500 when pollutants exceed all breakpoints", () => {
    // PM2.5 = 500 is well beyond the max breakpoint table value
    const result = calculateCPCBNAQI({ pm2_5: 500, pm10: 999 });
    expect(result.aqi).toBe(500);
    expect(result.category).toBe("Severe");
  });

  it("computes correct AQI for Good range (PM2.5 = 20)", () => {
    const result = calculateCPCBNAQI({ pm2_5: 20, pm10: 30 });
    expect(result.aqi).toBeLessThanOrEqual(50);
    expect(result.category).toBe("Good");
  });

  it("includes Severe health message without asthma flag", () => {
    const result = calculateCPCBNAQI({ pm2_5: 420, pm10: 600 });
    expect(result.healthMessage).toBeTruthy();
    expect(result.category).toBe("Severe");
  });
});
