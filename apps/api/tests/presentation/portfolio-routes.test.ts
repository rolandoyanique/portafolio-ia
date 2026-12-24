import { afterAll, describe, expect, it } from "vitest";
import { buildApp } from "../../src/main/app.js";

const app = await buildApp();

afterAll(async () => {
  await app.close();
});

describe("portfolio routes", () => {
  it("returns the public portfolio profile", async () => {
    const response = await app.inject({ method: "GET", url: "/api/v1/portfolio" });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toMatchObject({
      name: "Rolando Yanique Cespedes",
      email: "rolandoyanique@gmail.com"
    });
  });

  it("stores a valid contact request", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/api/v1/contact",
      payload: {
        name: "Ada Lovelace",
        email: "ada@example.com",
        subject: "Proyecto web",
        message: "Me gustaría conversar sobre un proyecto de software."
      }
    });

    expect(response.statusCode).toBe(201);
    expect(response.json()).toHaveProperty("id");
  });

  it("rejects an incomplete contact request", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/api/v1/contact",
      payload: { name: "A", email: "not-an-email", message: "corto" }
    });

    expect(response.statusCode).toBe(400);
  });
});
