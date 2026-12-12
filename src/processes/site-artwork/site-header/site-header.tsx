import { useTranslation } from "react-i18next";

import { LocaleTabs } from "@entities/localization/locale-tabs";
import { SiteHeaderGroup, SiteHeaderShell, SiteNavigation } from "@entities/site-artwork/site-header";
import { HeaderHomeLink, HeaderLocaleLink, HeaderSectionNavigation } from "@widgets/site-artwork/site-header";


function SiteHeader() {
    const { t } = useTranslation();

    return (
        <SiteHeaderShell>
            <SiteHeaderGroup>
                <HeaderHomeLink />
                <LocaleTabs aria-label={t("locale.label")}>
                    {(locale) => (
                        <HeaderLocaleLink key={locale} locale={locale} />
                    )}
                </LocaleTabs>
            </SiteHeaderGroup>
            <SiteNavigation aria-label={t("navigation.sections_label")}>
                {(section) => (
                    <HeaderSectionNavigation key={section} section={section} />
                )}
            </SiteNavigation>
        </SiteHeaderShell>
    );
}

export { SiteHeader };
