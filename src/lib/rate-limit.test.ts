import { describe, expect, it } from "vitest";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const OPTIONS = { limit: 3, windowMs: 60_000 };

describe("checkRateLimit", () => {
  it("allows up to the limit, then blocks with a retry hint", () => {
    const t0 = 1_000_000;
    for (let i = 0; i < 3; i += 1) {
      expect(checkRateLimit("rl-a", OPTIONS, t0 + i).allowed).toBe(true);
    }
    const blocked = checkRateLimit("rl-a", OPTIONS, t0 + 10_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
    expect(blocked.retryAfterSeconds).toBeLessThanOrEqual(60);
  });

  it("starts a fresh window after it expires", () => {
    const t0 = 2_000_000;
    for (let i = 0; i < 4; i += 1) checkRateLimit("rl-b", OPTIONS, t0);
    expect(checkRateLimit("rl-b", OPTIONS, t0 + 60_001).allowed).toBe(true);
  });

  it("tracks keys independently", () => {
    const t0 = 3_000_000;
    for (let i = 0; i < 4; i += 1) checkRateLimit("rl-c", OPTIONS, t0);
    expect(checkRateLimit("rl-d", OPTIONS, t0).allowed).toBe(true);
  });
});

describe("getClientIp", () => {
  it("prefers host-set x-vercel-forwarded-for and x-real-ip over client-spoofable x-forwarded-for", () => {
    const vercelReq = new Request("http://localhost", {
      headers: {
        "x-vercel-forwarded-for": "198.51.100.99",
        "x-real-ip": "10.0.0.2",
        "x-forwarded-for": "203.0.113.9, 10.0.0.1",
      },
    });
    expect(getClientIp(vercelReq)).toBe("198.51.100.99");

    const realIpReq = new Request("http://localhost", {
      headers: { "x-forwarded-for": "203.0.113.9, 10.0.0.1", "x-real-ip": "10.0.0.2" },
    });
    expect(getClientIp(realIpReq)).toBe("10.0.0.2");
  });

  it("falls back to x-forwarded-for and then unknown", () => {
    expect(
      getClientIp(new Request("http://localhost", { headers: { "x-forwarded-for": "203.0.113.9, 10.0.0.1" } })),
    ).toBe("203.0.113.9");
    expect(getClientIp(new Request("http://localhost"))).toBe("unknown");
  });
});
