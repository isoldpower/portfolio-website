import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";

import { CONSENT_COUNTRIES, COUNTRY_HEADER, UNKNOWN_COUNTRIES } from "../constants.ts";


const resolveChoiceRequirement = createServerFn({ method: "POST" })
    .handler((): boolean => {
        const country = getRequestHeader(COUNTRY_HEADER)?.trim().toUpperCase();

        return !country || UNKNOWN_COUNTRIES.has(country) || CONSENT_COUNTRIES.has(country);
    });

export { resolveChoiceRequirement };
