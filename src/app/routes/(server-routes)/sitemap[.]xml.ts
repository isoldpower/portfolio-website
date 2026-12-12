import { createFileRoute } from "@tanstack/react-router";

import { buildApiServers } from "@app/providers/api-servers";
import { listProjectOrder } from "@features/projects/api";
import { buildSitemap } from "@shared/lib/seo";


const apiServers = buildApiServers(import.meta.env);

async function serveSitemap(): Promise<Response> {
    const projects = await listProjectOrder({ client: apiServers.projectApi }).catch(() => {
        return [];
    });
    const pathnames = ["/", ...projects.map((project) => `/projects/${project.slug}`)];

    return new Response(buildSitemap(pathnames), {
        status: 200,
        headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
        },
    });
}

export const Route = createFileRoute("/(server-routes)/sitemap.xml")({
    server: {
        handlers: {
            GET: serveSitemap,
        },
    },
});
