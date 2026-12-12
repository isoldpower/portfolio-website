import { createRouter } from "@tanstack/react-router";

import { buildApiServers } from "@app/providers/api-servers";
import { createQueryClient } from "@app/providers/query-client.ts";
import { routeTree } from "@app/routes/routeTree.gen.ts";
import { NotFoundScreen, RouteErrorScreen } from "@processes/site-artwork/route-fallbacks";

const apiServers = buildApiServers(import.meta.env);

export function getRouter() {
    return createRouter({
        routeTree,
        context: { apiServers, queryClient: createQueryClient() },
        scrollRestoration: true,
        defaultPreload: "intent",
        defaultErrorComponent: RouteErrorScreen,
        defaultNotFoundComponent: NotFoundScreen
    });
}
