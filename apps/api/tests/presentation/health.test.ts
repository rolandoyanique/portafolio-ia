import { afterAll, describe, expect, it } from "vitest";
import { buildApp } from "../../src/main/app.js";

const app = await buildApp();

afterAll(async () => {
  await app.close();
});

describe("GET /health", () => {
  it("returns an operational status", async () => {
    const response = await app.inject({ method: "GET", url: "/health" });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ status: "ok" });
  });
});
