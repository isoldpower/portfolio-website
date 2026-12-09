# PostHog relay

Cloudflare Worker that serves PostHog from `https://nikitalapin.dev/burrow/*`, so ad blockers that cut off `*.posthog.com` don't drop analytics.

- `/burrow/static/*`, `/burrow/array/*` → `us-assets.i.posthog.com` (cached at the edge)
- everything else → `us.i.posthog.com`
- the remote config's `analytics.endpoint` is rewritten from `/i/v0/e/` to `/e/`, because EasyPrivacy blocks `/i/v0/e/` on any domain
- the path is deliberately not `/ingest`, `/posthog` or `/analytics`: filter lists block those

## Setup

1. Cloudflare dashboard → Workers & Pages → Create → Worker → "Hello World" → Deploy.
2. Edit code → replace everything with `worker.js` → Deploy.
3. Worker → Settings → Domains & Routes → Add → Route: zone `nikitalapin.dev`, route `nikitalapin.dev/burrow/*`.
4. Optional: in the same section, disable the `workers.dev` URL and preview URLs.
5. Check: `curl -s https://nikitalapin.dev/burrow/array/<CLIENT_POSTHOG_KEY>/config` returns JSON with `"analytics":{"endpoint":"/e/"}`.
6. Set the build variable `CLIENT_POSTHOG_HOST=https://nikitalapin.dev/burrow` and rebuild the image.

Do steps 1–5 before shipping an image built with the new `CLIENT_POSTHOG_HOST`, otherwise `/burrow/*` reaches the app and 404s.
