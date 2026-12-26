// Headers that are the same for every response. Static files are served by Cloudflare without
// running the Worker, so public/_headers repeats this list; a test keeps the two in step.
export const staticSecurityHeaders: Record<string, string> = {
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy":
    "accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()",
  "Cross-Origin-Opener-Policy": "same-origin",
};

export function createNonce(): string {
  return btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
}

// Inline scripts and styles run only with this response's nonce. Everything else must come from
// this site, so a new third-party script, font, image or form has to be allowed here first.
// The one exception is the Cloudflare Web Analytics script. Cloudflare adds it to pages under a
// versioned path, so the policy allows its host. It reports to /cdn-cgi/rum on this site.
export function contentSecurityPolicy(nonce: string): string {
  return [
    "default-src 'none'",
    `script-src 'self' 'nonce-${nonce}' https://static.cloudflareinsights.com`,
    `style-src 'self' 'nonce-${nonce}'`,
    "img-src 'self'",
    "font-src 'self'",
    "connect-src 'self'",
    "manifest-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join("; ");
}

// The dev server and the Lovable editor preview use inline scripts, websockets and an iframe
// that these headers block, so only production builds send them.
const enabled = import.meta.env.MODE === "production";

export function withSecurityHeaders(response: Response, nonce?: string): Response {
  if (!enabled) return response;
  const secured = new Response(response.body, response);
  for (const [name, value] of Object.entries(staticSecurityHeaders)) {
    secured.headers.set(name, value);
  }
  if (nonce) secured.headers.set("Content-Security-Policy", contentSecurityPolicy(nonce));
  return secured;
}
