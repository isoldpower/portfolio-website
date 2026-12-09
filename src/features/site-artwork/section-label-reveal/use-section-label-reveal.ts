import { useCallback, useRef, useState } from "react";

import { usePrefersReducedMotion } from "@shared/lib/hooks";

import { DEFAULT_TYPE_MS } from "./config.ts";
import { useTypewriter } from "./use-typewriter.ts";
import { useVisibilityRef } from "./use-visibility-ref.ts";

import type { RefCallback } from "react";


interface UseSectionLabelRevealParams {
    text: string;
    typeMs?: number;
}

interface UseSectionLabelRevealReturn {
    ref: RefCallback<HTMLElement>;
    typedLength: number;
    isTyping: boolean;
    isRevealed: boolean;
}

const useSectionLabelReveal = ({
    text,
    typeMs = DEFAULT_TYPE_MS
}: UseSectionLabelRevealParams): UseSectionLabelRevealReturn => {
    const isShown = useRef(false);
    const [isRevealed, setIsRevealed] = useState(false);
    const isReducedMotion = usePrefersReducedMotion();

    const {
        typedLength,
        isTyping,
        startTyping,
        showFullText,
        resetTyping
    } = useTypewriter({ text, typeMs });

    const revealLabel = useCallback(() => {
        if (isShown.current) {
            return;
        }

        isShown.current = true;
        setIsRevealed(true);

        if (isReducedMotion) {
            showFullText();
            return;
        }

        startTyping();
    }, [isReducedMotion, showFullText, startTyping]);

    const concealLabel = useCallback(() => {
        if (!isShown.current) {
            return;
        }

        isShown.current = false;
        setIsRevealed(false);
        resetTyping();
    }, [resetTyping]);

    const ref = useVisibilityRef({
        onVisible: revealLabel,
        onHidden: concealLabel
    });

    return { ref, typedLength, isTyping, isRevealed };
};

export { useSectionLabelReveal };
export type { UseSectionLabelRevealParams, UseSectionLabelRevealReturn };
