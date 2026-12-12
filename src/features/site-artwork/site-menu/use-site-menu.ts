import { useRouterState } from "@tanstack/react-router";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";

import type { MouseEvent, RefObject } from "react";


interface UseSiteMenuReturn {
    isOpen: boolean;
    menuId: string;
    triggerRef: RefObject<HTMLButtonElement | null>;
    panelRef: RefObject<HTMLDivElement | null>;
    toggle: () => void;
    close: () => void;
    handlePanelClick: (event: MouseEvent<HTMLElement>) => void;
}

const useSiteMenu = (): UseSiteMenuReturn => {
    const [isOpen, setIsOpen] = useState(false);
    const menuId = useId();
    const triggerRef = useRef<HTMLButtonElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const locationKey = useRouterState({
        select: (state) => `${state.location.pathname}#${state.location.hash}`
    });

    const close = useCallback(() => {
        setIsOpen(false);
    }, []);

    const toggle = useCallback(() => {
        setIsOpen((wasOpen) => {
            return !wasOpen;
        });
    }, []);

    const handlePanelClick = useCallback((event: MouseEvent<HTMLElement>) => {
        if (event.target instanceof Element && event.target.closest("a")) {
            close();
        }
    }, [close]);

    const handleKeyDown = useCallback((event: KeyboardEvent) => {
        if (event.key === "Escape") {
            close();
            triggerRef.current?.focus();
        }
    }, [close]);

    const focusFirstLink = useCallback(() => {
        panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    }, []);

    useEffect(() => {
        close();
    }, [locationKey, close]);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const root = document.documentElement;
        const previousOverflow = root.style.overflow;
        root.style.overflow = "hidden";
        document.addEventListener("keydown", handleKeyDown);
        focusFirstLink();

        return () => {
            root.style.overflow = previousOverflow;
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, handleKeyDown, focusFirstLink]);

    return useMemo(() => {
        return { isOpen, menuId, triggerRef, panelRef, toggle, close, handlePanelClick };
    }, [isOpen, menuId, toggle, close, handlePanelClick]);
};

export { useSiteMenu };
export type { UseSiteMenuReturn };
