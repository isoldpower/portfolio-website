const API_HOST = "us.i.posthog.com";
const ASSET_HOST = "us-assets.i.posthog.com";
const ROUTE_PREFIX = "/burrow";
const CAPTURE_ENDPOINT = "/e/";
const REMOTE_CONFIG_PATH = /^\/array\/[^/]+\/config$/;

const upstreamPathOf = (url) => {
    return url.pathname.slice(ROUTE_PREFIX.length) || "/";
};

const isAssetPath = (path) => {
    return path.startsWith("/static/") || path.startsWith("/array/");
};

const forwardRequest = (request, host, path, search) => {
    const upstreamRequest = new Request(`https://${host}${path}${search}`, request);
    const clientIp = request.headers.get("cf-connecting-ip");

    upstreamRequest.headers.delete("cookie");
    upstreamRequest.headers.delete("cf-connecting-ip");
    if (clientIp) {
        upstreamRequest.headers.set("x-forwarded-for", clientIp);
    }

    return fetch(upstreamRequest);
};

const pinCaptureEndpoint = async (upstreamResponse) => {
    const isJson = upstreamResponse.headers.get("content-type")?.includes("application/json");
    if (!upstreamResponse.ok || !isJson) {
        return upstreamResponse;
    }

    const remoteConfig = await upstreamResponse.json();
    const pinnedConfig = {
        ...remoteConfig,
        analytics: { ...remoteConfig.analytics, endpoint: CAPTURE_ENDPOINT },
    };
    const headers = new Headers(upstreamResponse.headers);

    headers.delete("content-length");
    headers.delete("content-encoding");

    return new Response(JSON.stringify(pinnedConfig), { status: upstreamResponse.status, headers });
};

const fetchAsset = async (request, context, path, search) => {
    const cachedResponse = await caches.default.match(request);
    if (cachedResponse) {
        return cachedResponse;
    }

    const upstreamResponse = await forwardRequest(request, ASSET_HOST, path, search);
    const assetResponse = REMOTE_CONFIG_PATH.test(path)
        ? await pinCaptureEndpoint(upstreamResponse)
        : upstreamResponse;

    if (assetResponse.ok) {
        context.waitUntil(caches.default.put(request, assetResponse.clone()));
    }

    return assetResponse;
};

export default {
    fetch: (request, env, context) => {
        const url = new URL(request.url);
        const path = upstreamPathOf(url);

        if (request.method === "GET" && isAssetPath(path)) {
            return fetchAsset(request, context, path, url.search);
        }

        return forwardRequest(request, API_HOST, path, url.search);
    },
};
