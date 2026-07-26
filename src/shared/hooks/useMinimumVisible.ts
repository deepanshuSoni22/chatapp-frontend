import { useEffect, useRef, useState } from "react";

export function useMinimumVisible(
    isVisible: boolean,
    minimumVisibleMs = 700
) {

    const [shouldRender, setShouldRender] =
        useState(isVisible);
    const shownAtRef = useRef<number | null>(null);
    const timeoutRef = useRef<number | null>(null);

    useEffect(() => {

        return () => {
            if (timeoutRef.current !== null) {
                window.clearTimeout(timeoutRef.current);
                timeoutRef.current = null;
            }
        };
    }, []);

    useEffect(() => {

        if (timeoutRef.current !== null) {
            window.clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }

        if (isVisible) {
            shownAtRef.current = Date.now();
            setShouldRender(true);
            return;
        }

        if (!shouldRender) {
            return;
        }

        const shownAt = shownAtRef.current;
        const elapsed = shownAt
            ? Date.now() - shownAt
            : minimumVisibleMs;
        const remaining = Math.max(
            minimumVisibleMs - elapsed,
            0
        );

        timeoutRef.current = window.setTimeout(() => {
            timeoutRef.current = null;
            setShouldRender(false);
        }, remaining);
    }, [
        isVisible,
        minimumVisibleMs,
        shouldRender
    ]);

    return shouldRender;
}