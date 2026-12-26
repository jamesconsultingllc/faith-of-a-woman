import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { contentSecurityPolicy, createNonce, staticSecurityHeaders } from "@/lib/security-headers";

describe("security headers", () => {
  it("sends the same headers for static files as for pages", () => {
    const [path, ...lines] = readFileSync("public/_headers", "utf8").trim().split("\n");
    const headers = Object.fromEntries(
      lines.map((line) => {
        const [name = "", ...value] = line.trim().split(": ");
        return [name, value.join(": ")];
      }),
    );

    expect(path).toBe("/*");
    expect(headers).toEqual(staticSecurityHeaders);
  });

  it("allows inline scripts and styles only with the nonce", () => {
    const policy = contentSecurityPolicy("abc");

    expect(policy).toContain("script-src 'self' 'nonce-abc'");
    expect(policy).toContain("style-src 'self' 'nonce-abc'");
    expect(policy).not.toContain("unsafe-");
  });

  it("allows no other site except the Cloudflare Web Analytics script", () => {
    const policy = contentSecurityPolicy("abc");

    expect(policy.match(/https?:[^\s;]+/g)).toEqual(["https://static.cloudflareinsights.com"]);
    expect(policy).toMatch(/script-src [^;]*https:\/\/static\.cloudflareinsights\.com(;|$)/);
    expect(policy).toContain("connect-src 'self';");
  });

  it("creates a new nonce each time", () => {
    expect(createNonce()).not.toBe(createNonce());
  });
});
