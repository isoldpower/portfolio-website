import { useCallback, useMemo, useState } from "react";

import { useTimeout } from "@shared/lib/hooks";

import { CURSOR_HOLD_MS, START_DELAY_MS, TYPE_JITTER_MS } from "./config.ts";


interface UseTypewriterParams {
    text: string;
    typeMs: number;
}

interface UseTypewriterReturn {
    typedLength: number;
    isTyping: boolean;
    startTyping: () => void;
    showFullText: () => void;
    resetTyping: () => void;
}

const useTypewriter = ({ text, typeMs }: UseTypewriterParams): UseTypewriterReturn => {
    const [typedLength, setTypedLength] = useState(0);
    const [isTyping, setIsTyping] = useState(false);
    const typingTimeout = useTimeout();

    const keystrokeDelay = useCallback((): number => {
        return typeMs + Math.random() * TYPE_JITTER_MS;
    }, [typeMs]);

    const holdCursor = useCallback(() => {
        typingTimeout.schedule(() => {
            setIsTyping(false);
        }, CURSOR_HOLD_MS);
    }, [typingTimeout]);

    const typeFrom = useCallback((length: number) => {
        setTypedLength(length);

        if (length >= text.length) {
            holdCursor();
            return;
        }

        typingTimeout.schedule(() => {
            typeFrom(length + 1);
        }, keystrokeDelay());
    }, [text, typingTimeout, holdCursor, keystrokeDelay]);

    const startTyping = useCallback(() => {
        setIsTyping(true);
        typingTimeout.schedule(() => {
            typeFrom(1);
        }, START_DELAY_MS);
    }, [typingTimeout, typeFrom]);

    const showFullText = useCallback(() => {
        setTypedLength(text.length);
    }, [text]);

    const resetTyping = useCallback(() => {
        typingTimeout.cancel();
        setIsTyping(false);
        setTypedLength(0);
    }, [typingTimeout]);

    return useMemo(() => {
        return {
            typedLength,
            isTyping,
            startTyping,
            showFullText,
            resetTyping
        };
    }, [typedLength, isTyping, startTyping, showFullText, resetTyping]);
};

export { useTypewriter };
export type { UseTypewriterParams, UseTypewriterReturn };
