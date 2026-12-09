import { ProjectBrowser } from "@entities/projects/project-browser";
import { useBrowserCards } from "@features/projects/project-browser";
import { ScrollStagger } from "@features/site-artwork/scroll-reveal";
import { AnimationComposer, ShowWhen } from "@shared/lib/components";

import { ProjectBrowserCard } from "./cards/project-browser-card.tsx";
import { ProjectBrowserWireframeCard } from "./cards/project-browser-wireframe-card.tsx";


function ProjectBrowserGrid() {
    const { cardViews, wireframeSlots, statusText, isEmpty } = useBrowserCards();

    return (
        <>
            <ProjectBrowser.Status>
                {statusText}
            </ProjectBrowser.Status>
            <ShowWhen when={isEmpty}>
                <ProjectBrowser.Empty>
                    _t(browser.empty)
                </ProjectBrowser.Empty>
            </ShowWhen>
            <ShowWhen when={!isEmpty}>
                <AnimationComposer>
                    <ScrollStagger />
                    <ProjectBrowser.Grid>
                        {cardViews.map((cardView) => (
                            <ProjectBrowserCard
                                key={cardView.project.key}
                                cardView={cardView}
                            />
                        ))}
                        {wireframeSlots.map((wireframeSlot) => (
                            <ProjectBrowserWireframeCard
                                key={wireframeSlot.slotKey}
                                wireframeSlot={wireframeSlot}
                            />
                        ))}
                    </ProjectBrowser.Grid>
                </AnimationComposer>
            </ShowWhen>
        </>
    );
}

export { ProjectBrowserGrid };
