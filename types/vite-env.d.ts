/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly CLIENT_SANITY_PROJECT_ID: string;
    readonly CLIENT_SANITY_DATASET: string;
    readonly CLIENT_SANITY_API_VERSION: string;
    readonly CLIENT_SANITY_USE_CDN: string;
    readonly CLIENT_FINANCE_API_BASE_URL: string;
    readonly CLIENT_API_SANDBOX?: string;
    readonly CLIENT_POSTHOG_KEY?: string;
    readonly CLIENT_POSTHOG_HOST?: string;
    readonly CLIENT_POSTHOG_UI_HOST?: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
