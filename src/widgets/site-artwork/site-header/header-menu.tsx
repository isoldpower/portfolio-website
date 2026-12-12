import { useTranslation } from "react-i18next";

import { SiteMenuButton, SiteMenuItem, SiteMenuPanel } from "@entities/site-artwork/site-header";
import { FocusOutline, InsetFocusOutline } from "@features/site-artwork/focus-outline";
import { NavigateToSection } from "@features/site-artwork/section-navigation";
import { useSiteMenu } from "@features/site-artwork/site-menu";
import { AnimationComposer } from "@shared/lib/components";


function HeaderMenu() {
    const { t } = useTranslation();
    const siteMenu = useSiteMenu();

    return (
        <div className="sm:hidden">
            <AnimationComposer>
                <FocusOutline />
                <SiteMenuButton
                    ref={siteMenu.triggerRef}
                    isOpen={siteMenu.isOpen}
                    aria-controls={siteMenu.menuId}
                    label={t(siteMenu.isOpen ? "navigation.menu_close" : "navigation.menu_open")}
                    onClick={siteMenu.toggle}
                />
            </AnimationComposer>
            <SiteMenuPanel
                id={siteMenu.menuId}
                ref={siteMenu.panelRef}
                isOpen={siteMenu.isOpen}
                aria-label={t("navigation.sections_label")}
                prompt={t("navigation.menu_prompt")}
                onClick={siteMenu.handlePanelClick}
            >
                {(section, index) => (
                    <AnimationComposer key={section}>
                        <InsetFocusOutline />
                        <NavigateToSection section={section} className="block">
                            <SiteMenuItem index={index}>
                                {t(`navigation.${section}`)}
                            </SiteMenuItem>
                        </NavigateToSection>
                    </AnimationComposer>
                )}
            </SiteMenuPanel>
        </div>
    );
}

export { HeaderMenu };
