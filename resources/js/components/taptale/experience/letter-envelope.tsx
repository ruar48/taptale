import * as DialogPrimitive from '@radix-ui/react-dialog';
import { BookOpen, ChevronRight, Heart, Pointer, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { themeFor, themeStyle } from '@/components/taptale/experience/config';
import { RuledLine, WaxSeal } from '@/components/taptale/experience/note-decor';
import {
    EditableText,
    useExperience,
} from '@/components/taptale/experience/shared';

type Stage = 'closed' | 'peek' | 'pulled';

/** How long the letter takes to leave the envelope before it unfolds. */
const PULL_OUT_MS = 550;

/** Letters longer than this do not fit on the part that peeks out. */
const PREVIEW_LENGTH = 130;

/**
 * The page's letter, sealed in an envelope. The first tap opens the flap and
 * slides out a short preview; "Read more" pulls the letter all the way out
 * and unfolds it full size.
 */
export function LetterEnvelope({ parts }: { parts: string[] }) {
    const { experience, editable } = useExperience();
    const [stage, setStage] = useState<Stage>('closed');
    const [reading, setReading] = useState(false);
    const pullTimer = useRef<number | undefined>(undefined);

    useEffect(() => () => window.clearTimeout(pullTimer.current), []);

    const isOpen = stage !== 'closed';
    const preview = parts.join(' ');
    const isLong = preview.length > PREVIEW_LENGTH || parts.length > 1;

    const toggle = () => {
        window.clearTimeout(pullTimer.current);
        setStage(isOpen ? 'closed' : 'peek');
    };

    const pullOut = () => {
        window.clearTimeout(pullTimer.current);
        setStage('pulled');
        pullTimer.current = window.setTimeout(
            () => setReading(true),
            PULL_OUT_MS,
        );
    };

    const putBack = () => {
        setReading(false);
        setStage('peek');
    };

    return (
        <div className="letter-envelope" data-stage={stage}>
            <div className="relative aspect-[17/10] [perspective:1100px]">
                <span className="letter-envelope-back absolute inset-0 rounded-xl shadow-[0_26px_50px_-18px_rgb(0_0_0/0.5)]" />
                <span className="letter-envelope-flap absolute inset-x-0 top-0 h-[58%] origin-top [clip-path:polygon(0_0,100%_0,50%_100%)]" />

                <div
                    className="letter-envelope-letter absolute inset-x-[5%] bottom-[4%] z-10 overflow-hidden rounded-xl px-5 pt-6 text-center text-[var(--x-paper-ink)] shadow-[0_4px_22px_-6px_rgb(0_0_0/0.35)] sm:px-8 sm:pt-9"
                    inert={!isOpen}
                >
                    <p className="line-clamp-4 text-sm leading-[1.4rem] italic sm:text-base sm:leading-[1.7rem]">
                        {preview || 'Your letter goes in here'}
                    </p>
                    <button
                        type="button"
                        onClick={pullOut}
                        className="letter-envelope-button mt-4 inline-flex min-h-10 items-center gap-2.5 rounded-full px-5 text-sm font-medium text-white shadow-[0_8px_18px_-8px_rgb(0_0_0/0.6)] transition hover:scale-105 sm:mt-5 sm:min-h-11 sm:px-6"
                    >
                        <BookOpen className="size-5" />
                        {editable
                            ? 'Read or edit letter'
                            : isLong
                              ? 'Read more'
                              : 'Open letter'}
                        <ChevronRight className="size-4" />
                    </button>
                </div>

                <EnvelopeFront />

                <span className="pointer-events-none absolute top-[53%] left-1/2 z-40 w-[17%] -translate-x-1/2 -translate-y-1/2">
                    <WaxSeal className="letter-envelope-seal aspect-square w-full" />
                </span>

                <button
                    type="button"
                    onClick={toggle}
                    aria-expanded={isOpen}
                    aria-label={
                        isOpen ? 'Close the envelope' : 'Open the envelope'
                    }
                    className="absolute inset-0 z-50 cursor-pointer rounded-xl"
                />
            </div>
            <RuledLine className="mt-7 text-[var(--x-muted)]">
                <p className="flex items-center gap-2.5 text-center text-sm">
                    <Pointer className="size-6 shrink-0 text-[var(--x-accent)]" />
                    {isOpen
                        ? 'Tap the envelope to close it'
                        : editable
                          ? 'Tap to read or edit your letter'
                          : 'Tap the envelope to read'}
                </p>
            </RuledLine>

            <DialogPrimitive.Root
                open={reading}
                onOpenChange={(open) => !open && putBack()}
            >
                <DialogPrimitive.Portal>
                    <DialogPrimitive.Overlay className="letter-sheet-overlay fixed inset-0 z-50 bg-black/55 backdrop-blur-sm" />
                    <DialogPrimitive.Content
                        aria-describedby={undefined}
                        onEscapeKeyDown={(event) =>
                            editable && event.preventDefault()
                        }
                        onClick={(event) =>
                            event.target === event.currentTarget && putBack()
                        }
                        className="letter-sheet-scroll fixed inset-0 z-50 overflow-x-hidden overflow-y-auto overscroll-contain px-4 py-10 outline-none sm:py-16"
                        style={{
                            ...themeStyle(themeFor(experience.theme)),
                            background: 'transparent',
                        }}
                    >
                        <div className="letter-sheet relative mx-auto max-w-xl rounded-2xl bg-[var(--x-paper)] px-6 py-10 text-[var(--x-paper-ink)] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)] sm:px-12 sm:py-14">
                            <DialogPrimitive.Close
                                aria-label="Put the letter back"
                                className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-full transition hover:bg-black/5"
                            >
                                <X className="size-5" />
                            </DialogPrimitive.Close>
                            <WaxSeal className="mx-auto mb-5 size-16" />
                            <DialogPrimitive.Title className="text-center text-3xl font-semibold tracking-tight">
                                {experience.recipient_name
                                    ? `To ${experience.recipient_name},`
                                    : 'A letter for you'}
                            </DialogPrimitive.Title>
                            <EditableText
                                block
                                multiline
                                field="message"
                                value={experience.message}
                                placeholder="Tap to write your letter"
                                label="Your letter"
                                className="mt-6 space-y-4 leading-relaxed break-words"
                            >
                                {parts.map((part, index) => (
                                    <p
                                        key={index}
                                        className="whitespace-pre-line"
                                    >
                                        {part}
                                    </p>
                                ))}
                            </EditableText>
                            <RuledLine className="mt-8 text-[var(--x-accent)]">
                                <Heart className="size-4" fill="currentColor" />
                            </RuledLine>
                            {experience.sender_name && (
                                <p className="mt-4 text-center font-script text-4xl">
                                    — {experience.sender_name}
                                </p>
                            )}
                        </div>
                    </DialogPrimitive.Content>
                </DialogPrimitive.Portal>
            </DialogPrimitive.Root>
        </div>
    );
}

/** The front of the envelope: two sides with the pocket folded over them. */
function EnvelopeFront() {
    const id = useId();

    return (
        <svg
            aria-hidden
            viewBox="0 0 460 270"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-20 size-full"
        >
            <defs>
                <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop
                        offset="0"
                        style={{
                            stopColor:
                                'color-mix(in oklab, var(--x-accent) 90%, white)',
                        }}
                    />
                    <stop
                        offset="1"
                        style={{
                            stopColor:
                                'color-mix(in oklab, var(--x-accent) 92%, black)',
                        }}
                    />
                </linearGradient>
            </defs>
            <path
                className="letter-envelope-side"
                d="M0 8Q0 0 8 5L250 150 10 268Q0 264 0 256Z"
            />
            <path
                className="letter-envelope-side"
                d="M460 8Q460 0 452 5L210 150 450 268Q460 264 460 256Z"
            />
            <path
                className="letter-envelope-pocket"
                fill={`url(#${id})`}
                d="M3 264L208 132Q230 119 252 132L457 264Q454 270 446 270H14Q6 270 3 264Z"
            />
        </svg>
    );
}
