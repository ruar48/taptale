import { Heart } from 'lucide-react';
import { useId } from 'react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * The "TT" monogram with its heart, drawn in the current color.
 */
export function Monogram({ className }: { className?: string }) {
    return (
        <svg
            aria-hidden
            viewBox="0 0 48 48"
            fill="currentColor"
            className={className}
        >
            <path d="M24 13.6s-4.6-2.8-4.6-5.9a2.5 2.5 0 0 1 4.6-1.4 2.5 2.5 0 0 1 4.6 1.4c0 3.1-4.6 5.9-4.6 5.9Z" />
            <path d="M7 16.5h18v5.2h-1.6c-.3-2-1-2.7-3-2.7h-2.2v15c0 1.7.5 2.1 2.4 2.2V38h-9.2v-1.8c1.9-.1 2.4-.5 2.4-2.2V19h-2.2c-2 0-2.7.7-3 2.7H7Z" />
            <path d="M23.5 22.5H41v5.2h-1.6c-.3-2-1-2.7-3-2.7h-2v15c0 1.7.5 2.1 2.4 2.2V44h-9.1v-1.8c1.9-.1 2.4-.5 2.4-2.2V25h-2c-2 0-2.7.7-3 2.7h-1.6Z" />
        </svg>
    );
}

/** The wobbly edge of a wax seal, as a closed curve around (50, 50). */
const WAX_EDGE =
    'M50 3C60 2 66 8 73 11C81 14 89 20 91 29C93 37 98 43 97 52C96 61 93 66 90 74C86 83 78 88 70 91C62 95 56 98 47 97C38 97 32 93 25 89C17 84 11 78 8 69C5 61 2 55 3 46C4 37 8 32 11 24C15 16 23 11 31 8C38 5 43 3 50 3Z';

/**
 * A wax seal pressed with the monogram, tinted with the page's accent.
 */
export function WaxSeal({ className }: { className?: string }) {
    const id = useId();

    return (
        <span
            aria-hidden
            className={cn(
                'relative flex items-center justify-center text-[color-mix(in_oklab,var(--x-accent)_48%,white)]',
                className,
            )}
        >
            <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 size-full drop-shadow-[0_4px_6px_rgb(0_0_0/0.35)]"
            >
                <defs>
                    <radialGradient id={id} cx="35%" cy="28%" r="80%">
                        <stop
                            offset="0"
                            style={{
                                stopColor:
                                    'color-mix(in oklab, var(--x-accent) 88%, white)',
                            }}
                        />
                        <stop
                            offset="0.55"
                            style={{
                                stopColor:
                                    'color-mix(in oklab, var(--x-accent) 92%, black)',
                            }}
                        />
                        <stop
                            offset="1"
                            style={{
                                stopColor:
                                    'color-mix(in oklab, var(--x-accent) 70%, black)',
                            }}
                        />
                    </radialGradient>
                </defs>
                <path d={WAX_EDGE} fill={`url(#${id})`} />
                <circle
                    cx="50"
                    cy="50"
                    r="36"
                    style={{
                        fill: 'color-mix(in oklab, var(--x-accent) 84%, black)',
                    }}
                />
                <circle
                    cx="50"
                    cy="51"
                    r="36"
                    fill="none"
                    strokeWidth="1.5"
                    style={{
                        stroke: 'color-mix(in oklab, var(--x-accent) 75%, white)',
                    }}
                />
                <circle
                    cx="50"
                    cy="49.5"
                    r="36"
                    fill="none"
                    stroke="rgb(0 0 0 / 0.25)"
                    strokeWidth="1.5"
                />
            </svg>
            <Monogram className="relative size-[56%] drop-shadow-[0_1px_0_rgb(0_0_0/0.35)]" />
        </span>
    );
}

/** A hand-drawn heart outline. */
export function DoodleHeart({ className }: { className?: string }) {
    return (
        <svg
            aria-hidden
            viewBox="0 0 64 64"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M14 60C8 46 2 28 10 16c7-10 19-5 21 8C34 8 48 1 56 9c10 11-3 28-18 38-8 5-16 9-27 9" />
        </svg>
    );
}

/** Three little strokes, as if the photo just popped. */
export function DoodleSparks({ className }: { className?: string }) {
    return (
        <svg
            aria-hidden
            viewBox="0 0 60 64"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            className={className}
        >
            <path d="M40 4l7 22M12 22l18 14M4 58l24-2" />
        </svg>
    );
}

/** A thin rule with whatever stands in the middle of it. */
export function RuledLine({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                'flex items-center justify-center gap-4 before:h-px before:w-10 before:shrink before:bg-current before:opacity-40 after:h-px after:w-10 after:shrink after:bg-current after:opacity-40 sm:before:w-16 sm:after:w-16',
                className,
            )}
        >
            {children}
        </div>
    );
}

function Blossom({ className }: { className?: string }) {
    return (
        <svg aria-hidden viewBox="-50 -50 100 100" className={className}>
            {[0, 72, 144, 216, 288].map((angle) => (
                <ellipse
                    key={angle}
                    cy="-25"
                    rx="19"
                    ry="24"
                    transform={`rotate(${angle})`}
                    style={{
                        fill: 'color-mix(in oklab, var(--x-accent) 65%, white)',
                    }}
                />
            ))}
            <circle
                r="8"
                style={{
                    fill: 'color-mix(in oklab, var(--x-accent) 90%, black)',
                }}
            />
        </svg>
    );
}

/** How strongly the ribbon shows along its way from left to right. */
const RIBBON_STOPS = [
    { offset: 0, opacity: 0.85 },
    { offset: 0.35, opacity: 0.35 },
    { offset: 0.7, opacity: 0.35 },
    { offset: 1, opacity: 0.8 },
];

/**
 * Behind the note: soft waves in the corners, a ribbon that ties itself into
 * a heart on its way across, out-of-focus blossoms and the Taptale mark.
 */
export function NoteBackdrop() {
    const id = useId();

    return (
        <div
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden"
        >
            <div className="absolute inset-0 [mask-image:linear-gradient(transparent,black_12%,black_86%,transparent)]">
                <span className="absolute -top-32 -left-32 h-80 w-[34rem] max-w-[80%] rotate-[-18deg] rounded-[50%] bg-[color-mix(in_oklab,var(--x-accent)_16%,transparent)]" />
                <span className="absolute -right-40 -bottom-40 h-96 w-[36rem] max-w-[90%] rotate-[-28deg] rounded-[50%] bg-[color-mix(in_oklab,var(--x-accent)_18%,transparent)]" />
                <span className="absolute -bottom-36 -left-24 h-56 w-[40rem] max-w-[90%] rotate-[8deg] rounded-[50%] bg-[color-mix(in_oklab,var(--x-accent)_12%,transparent)]" />

                <svg
                    viewBox="0 0 1280 718"
                    className="absolute top-1/2 left-0 hidden w-full -translate-y-1/2 overflow-visible lg:block"
                >
                    <defs>
                        <linearGradient id={id} x1="0" x2="1">
                            {RIBBON_STOPS.map((stop) => (
                                <stop
                                    key={stop.offset}
                                    offset={stop.offset}
                                    style={{
                                        stopColor: 'var(--x-accent)',
                                        stopOpacity: stop.opacity,
                                    }}
                                />
                            ))}
                        </linearGradient>
                    </defs>
                    <path
                        d="M-10 472C50 474 88 456 118 426c8-6 15-2 10 6-32 40-75 62-138 64Z"
                        style={{ fill: 'var(--x-accent)', opacity: 0.8 }}
                    />
                    <path
                        d="M118 428c42 8 72-23 122-40 90-38 240-58 340-62 100-4 180 46 280 40 120-6 180-48 230-60 70-16 110-91 210-101v23c-85 12-120 77-200 92-50 12-120 58-240 62-110 6-180-38-280-34-100 4-250 24-335 58-45 20-85 42-127 22Z"
                        fill={`url(#${id})`}
                    />
                    <path
                        d="M123 428C62 396 78 346 106 356c14 5 16 20 15 32 3-16 17-32 33-26 24 10 6 46-31 66"
                        fill="none"
                        strokeWidth="8"
                        strokeLinecap="round"
                        style={{ stroke: 'var(--x-accent)', opacity: 0.85 }}
                    />
                </svg>

                <Blossom className="absolute -bottom-10 -left-12 size-28 opacity-70 blur-[6px] sm:-bottom-12 sm:-left-14 sm:size-48" />
                <Blossom className="absolute bottom-20 -left-12 hidden size-28 rotate-45 opacity-50 blur-[8px] sm:block" />
                <Blossom className="absolute -right-12 -bottom-8 size-28 rotate-12 opacity-60 blur-[7px] sm:-bottom-10 sm:size-44" />
            </div>

            <div className="absolute top-8 left-8 hidden items-center gap-4 text-[color-mix(in_oklab,var(--x-accent)_70%,var(--x-ink))] lg:flex">
                <span className="flex size-14 items-center justify-center rounded-full border-2 border-current p-[3px]">
                    <span className="flex size-full items-center justify-center rounded-full bg-current">
                        <Monogram className="size-8 text-[var(--x-base)]" />
                    </span>
                </span>
                <span className="h-11 w-px bg-current opacity-50" />
                <span className="text-sm font-medium tracking-[0.2em] uppercase">
                    Taptale
                </span>
            </div>
        </div>
    );
}

/** The small heart and ruled eyebrow above the note's heading. */
export function NoteEyebrow({ children }: { children: ReactNode }) {
    return (
        <div className="text-[var(--x-accent)]">
            <Heart className="mx-auto size-4 opacity-80" fill="currentColor" />
            <RuledLine className="mt-2 text-xs font-semibold tracking-[0.3em] uppercase">
                <span className="text-center">{children}</span>
            </RuledLine>
        </div>
    );
}
