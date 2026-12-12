import { useTranslation } from "react-i18next";

import { CarrotIsland } from "@entities/site-artwork/carrot-island";
import { useCarrotIsland } from "@features/site-artwork/carrot-island";
import { FocusOutline } from "@features/site-artwork/focus-outline";
import { AnimationComposer } from "@shared/lib/components";


function CarrotIslandScene() {
    const { t } = useTranslation();
    const { ref, carrot, pull } = useCarrotIsland();
    const isPulled = carrot === "pulled";

    return (
        <CarrotIsland ref={ref}>
            <CarrotIsland.Caption
                title={t(isPulled ? "contacts.island_done_title" : "contacts.island_title")}
                hint={isPulled ? undefined : t("contacts.island_hint")}
            />
            <CarrotIsland.Stage>
                <CarrotIsland.Rabbit carrot={carrot} label={t("contacts.island_label")} />
                <AnimationComposer>
                    <FocusOutline />
                    <CarrotIsland.Pull
                        aria-label={t("contacts.island_pull")}
                        disabled={isPulled}
                        onClick={pull}
                    />
                </AnimationComposer>
            </CarrotIsland.Stage>
        </CarrotIsland>
    );
}

export { CarrotIslandScene };
