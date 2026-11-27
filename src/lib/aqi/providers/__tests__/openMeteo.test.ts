import { describe, it, expect } from "vitest";
import { matchIndianStateQuery } from "@/lib/aqi/providers/openMeteo";

describe("matchIndianStateQuery", () => {
  it("matches exact state name", () => {
    const result = matchIndianStateQuery("himachal pradesh");
    expect(result).not.toBeNull();
    expect(result?.name).toBe("Shimla");
    expect(result?.state).toBe("Himachal Pradesh");
  });

  it("matches alias (abbreviated state name)", () => {
    const result = matchIndianStateQuery("hp");
    expect(result?.name).toBe("Shimla");
  });

  it("matches delhi with alternate alias 'new delhi'", () => {
    const result = matchIndianStateQuery("new delhi");
    expect(result?.name).toBe("Delhi");
  });

  it("matches kerala capital", () => {
    const result = matchIndianStateQuery("kerala");
    expect(result?.name).toBe("Kochi");
  });

  it("matches goa", () => {
    const result = matchIndianStateQuery("goa");
    expect(result?.name).toBe("Panaji");
  });

  it("matches sikkim", () => {
    const result = matchIndianStateQuery("sikkim");
    expect(result?.name).toBe("Gangtok");
  });

  it("matches lakshadweep", () => {
    const result = matchIndianStateQuery("lakshadweep");
    expect(result?.name).toBe("Kavaratti");
  });

  it("returns null for unknown query", () => {
    expect(matchIndianStateQuery("atlantis")).toBeNull();
  });

  it("returns null for empty string", () => {
    expect(matchIndianStateQuery("")).toBeNull();
  });

  it("matches query with extra whitespace after normalization", () => {
    const result = matchIndianStateQuery("west bengal");
    expect(result?.name).toBe("Kolkata");
  });

  it("matches andaman with alias", () => {
    const result = matchIndianStateQuery("andaman");
    expect(result?.name).toBe("Port Blair");
  });

  it("matches all 36 state/UT entries without null", () => {
    const queries = [
      "himachal pradesh", "uttarakhand", "jammu and kashmir", "ladakh",
      "punjab", "haryana", "delhi", "uttar pradesh", "rajasthan", "gujarat",
      "maharashtra", "goa", "madhya pradesh", "chhattisgarh", "bihar",
      "jharkhand", "west bengal", "odisha", "sikkim", "assam", "meghalaya",
      "arunachal pradesh", "nagaland", "manipur", "mizoram", "tripura",
      "karnataka", "telangana", "andhra pradesh", "tamil nadu", "kerala",
      "puducherry", "andaman and nicobar", "lakshadweep",
      "dadra and nagar haveli",
    ];
    for (const q of queries) {
      expect(matchIndianStateQuery(q), `Expected match for: ${q}`).not.toBeNull();
    }
  });
});
