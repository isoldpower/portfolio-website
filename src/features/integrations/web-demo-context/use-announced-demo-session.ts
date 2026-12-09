import { useEffect, useMemo, useState } from "react";

import { DEMO_SESSION_ID_PATTERN, DEMO_SESSION_MESSAGE_TYPE } from "./config.ts";


interface AnnouncedDemoSession {
    origin: string;
    id: string;
}

function useAnnouncedDemoSession(frameSource: string | null): string | null {
    const [announced, setAnnounced] = useState<AnnouncedDemoSession | null>(null);

    const frameOrigin = useMemo(() => {
        if (frameSource === null) {
            return null;
        }

        try {
            return new URL(frameSource).origin;
        } catch {
            return null;
        }
    }, [frameSource]);

    useEffect(() => {
        if (frameOrigin === null) {
            return;
        }

        const receiveAnnouncement = (event: MessageEvent<unknown>): void => {
            if (event.origin !== frameOrigin || typeof event.data !== "object" || event.data === null) {
                return;
            }

            const { type, demoSession } = event.data as Partial<Record<"type" | "demoSession", unknown>>;

            if (
                type !== DEMO_SESSION_MESSAGE_TYPE ||
                typeof demoSession !== "string" ||
                !DEMO_SESSION_ID_PATTERN.test(demoSession)
            ) {
                return;
            }

            setAnnounced({ origin: frameOrigin, id: demoSession });
        };

        window.addEventListener("message", receiveAnnouncement);

        return () => {
            window.removeEventListener("message", receiveAnnouncement);
        };
    }, [frameOrigin]);

    return announced !== null && announced.origin === frameOrigin ? announced.id : null;
}

export { useAnnouncedDemoSession };
