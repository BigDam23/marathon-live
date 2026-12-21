import { describe, it, expect } from "vitest";
import { buildApp } from "./app";

const valid = {
  runnerId: "r1",
  raceId: "mtl-2026",
  lat: 45.5,
  lon: -73.56,
  timestamp: 1767225600000,
};

describe("POST /positions", () => {
  it("accepte une position valide et la transmet", async () => {
    const received: unknown[] = [];
    const app = buildApp(async (p) => {
      received.push(p);
    });
    const res = await app.inject({ method: "POST", url: "/positions", payload: valid });
    expect(res.statusCode).toBe(202);
    expect(received).toHaveLength(1);
  });

  it("refuse une latitude hors limites", async () => {
    const app = buildApp(async () => {});
    const res = await app.inject({
      method: "POST",
      url: "/positions",
      payload: { ...valid, lat: 120 },
    });
    expect(res.statusCode).toBe(400);
  });

  it("refuse un corps incomplet", async () => {
    const app = buildApp(async () => {});
    const res = await app.inject({
      method: "POST",
      url: "/positions",
      payload: { runnerId: "r1" },
    });
    expect(res.statusCode).toBe(400);
  });
});