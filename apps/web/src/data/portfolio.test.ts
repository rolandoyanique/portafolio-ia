import { describe, expect, it } from "vitest";
import { fallbackPortfolio } from "./portfolio";

describe("fallback portfolio content", () => {
  it("labels placeholder projects as examples", () => {
    expect(fallbackPortfolio.projects).not.toHaveLength(0);
    expect(fallbackPortfolio.projects.every((project) => project.example)).toBe(true);
  });

  it("includes a complete contact address", () => {
    expect(fallbackPortfolio.email).toMatch(/^[^@]+@[^@]+\.[^@]+$/);
  });
});
