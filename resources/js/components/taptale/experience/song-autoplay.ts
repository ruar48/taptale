import { useEffect, useRef } from 'react';

/** Everything a browser may accept as the visitor's permission for sound. */
const GESTURES = ['click', 'touchend', 'keydown'] as const;

/** Controls that act on their own "click", which is handled afterwards. */
const CONTROLS = 'a, button, input, textarea, select, label, [role="button"]';

/**
 * Starts the song as soon as the page opens. Browsers that only allow sound
 * after a tap refuse that first attempt, so it is repeated on the visitor's
 * taps and key presses until the song plays.
 *
 * `attempt` resolves false while the browser still blocks the sound. Pages
 * previewed inside a frame (the order wizard) stay quiet.
 */
export function useSongAutoplay(
    ready: boolean,
    attempt: (byVisitor: boolean) => Promise<boolean>,
): void {
    const attemptRef = useRef(attempt);
    const startedRef = useRef(false);

    useEffect(() => {
        attemptRef.current = attempt;
    });

    useEffect(() => {
        if (!ready || startedRef.current || window.self !== window.top) {
            return;
        }

        let cancelled = false;
        let trying = false;

        const stop = () =>
            GESTURES.forEach((gesture) =>
                document.removeEventListener(gesture, onGesture),
            );

        const run = async (byVisitor: boolean) => {
            trying = true;
            const started = await attemptRef.current(byVisitor);
            trying = false;

            if (cancelled || startedRef.current) {
                return;
            }

            if (started) {
                startedRef.current = true;
                stop();
            } else {
                GESTURES.forEach((gesture) =>
                    document.addEventListener(gesture, onGesture),
                );
            }
        };

        function onGesture(event: Event) {
            const target = event.target instanceof Element ? event.target : null;

            /* Lifting the finger after a scroll does not allow sound. */
            const allowsSound = navigator.userActivation?.isActive ?? true;

            /*
             * Buttons are left to their click, so a play button is not
             * started by the touch and then paused by the click after it.
             */
            if (
                trying ||
                !allowsSound ||
                target?.closest('video') ||
                (event.type !== 'click' && target?.closest(CONTROLS))
            ) {
                return;
            }

            void run(true);
        }

        void run(false);

        return () => {
            cancelled = true;
            stop();
        };
    }, [ready]);
}

/**
 * Plays an audio element with sound. Resolves false only when the browser
 * wants a tap first, so a missing file or a visitor's pause is not retried.
 */
export function playWithSound(
    element: HTMLAudioElement,
    byVisitor: boolean,
): Promise<boolean> {
    if (byVisitor) {
        element.muted = false;
    }

    if (!element.paused) {
        return Promise.resolve(!element.muted);
    }

    return element
        .play()
        .then(() => true)
        .catch((error: unknown) => {
            return !(
                error instanceof DOMException &&
                error.name === 'NotAllowedError'
            );
        });
}
