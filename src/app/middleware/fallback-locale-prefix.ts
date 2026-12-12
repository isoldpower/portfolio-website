import { createMiddleware } from "@tanstack/react-start";

import { FALLBACK_LOCALE, serializeLocaleCookie, stripFallbackPrefix } from "@shared/lib/i18n";


const fallbackLocalePrefixMiddleware = createMiddleware().server(({ request, next }) => {
    const url = new URL(request.url);
    const unprefixedPath = stripFallbackPrefix(url.pathname);

    if (unprefixedPath === null) {
        return next();
    }

    return new Response(null, {
        status: 307,
        headers: {
            "Location": `${unprefixedPath}${url.search}`,
            "Set-Cookie": serializeLocaleCookie(FALLBACK_LOCALE),
            "Cache-Control": "private, no-store",
        },
    });
});

export { fallbackLocalePrefixMiddleware };
