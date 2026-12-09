import { useState } from "react";

import { ScrollTrigger, useGSAP } from "@shared/lib/gsap";


const usePageProgress = (): number => {
    const [percent, setPercent] = useState(0);

    useGSAP(() => {
        ScrollTrigger.create({
            start: 0,
            end: "max",
            onUpdate: (activeTrigger) => {
                setPercent(Math.round(activeTrigger.progress * 100));
            },
        });
    });

    return percent;
};

export { usePageProgress };
