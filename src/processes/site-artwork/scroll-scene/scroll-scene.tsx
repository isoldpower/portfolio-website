import { useScrollReveal } from "@features/site-artwork/scroll-reveal";
import { useHashAnchoring } from "@features/site-artwork/section-navigation";
import { ScrollRail } from "@widgets/site-artwork/scroll-rail";


interface ScrollSceneProps {
    sectionIds: readonly string[];
}

function ScrollScene({ sectionIds }: ScrollSceneProps) {
    useScrollReveal();
    useHashAnchoring();

    return (
        <ScrollRail sectionIds={sectionIds} />
    );
}

export { ScrollScene };
export type { ScrollSceneProps };
