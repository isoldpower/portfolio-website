const COUNTRY_HEADER = "cf-ipcountry";

const CONSENT_COUNTRIES: ReadonlySet<string> = new Set([
    "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE",
    "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
    "IS", "LI", "NO",
    "GB", "CH",
]);

const UNKNOWN_COUNTRIES: ReadonlySet<string> = new Set(["XX", "T1"]);

export { CONSENT_COUNTRIES, COUNTRY_HEADER, UNKNOWN_COUNTRIES };
