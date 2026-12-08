import type { PostHogConfig } from "posthog-js";


const DEFAULT_API_HOST = "https://us.i.posthog.com";
const DEFAULT_UI_HOST = "https://us.posthog.com";

const POSTHOG_KEY = import.meta.env.CLIENT_POSTHOG_KEY ?? "";

const POSTHOG_OPTIONS: Partial<PostHogConfig> = {
    api_host: import.meta.env.CLIENT_POSTHOG_HOST || DEFAULT_API_HOST,
    ui_host: import.meta.env.CLIENT_POSTHOG_UI_HOST || DEFAULT_UI_HOST,
    defaults: "2026-08-30",
    capture_pageview: "history_change",
    capture_pageleave: true,
    cookieless_mode: "on_reject",
    person_profiles: "identified_only",
    session_recording: {
        maskAllInputs: true,
    },
};

export { POSTHOG_KEY, POSTHOG_OPTIONS };
