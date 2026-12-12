import { createCsrfMiddleware, createStart } from "@tanstack/react-start";

import { fallbackLocalePrefixMiddleware } from "@app/middleware/fallback-locale-prefix.ts";


const csrfMiddleware = createCsrfMiddleware({
    filter: (context) => {
        return context.handlerType === "serverFn";
    },
});

export const startInstance = createStart(() => ({
    requestMiddleware: [
        csrfMiddleware,
        fallbackLocalePrefixMiddleware
    ],
}));
