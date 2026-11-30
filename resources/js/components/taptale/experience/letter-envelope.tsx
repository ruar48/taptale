import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Heart, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { themeFor, themeStyle } from '@/components/taptale/experience/config';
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
            <div className="relative aspect-[3/2] [perspective:900px]">
                <span className="letter-envelope-back absolute inset-0 rounded-lg shadow-[0_26px_50px_-20px_rgb(0_0_0/0.5)]" />
                <span className="letter-envelope-flap absolute inset-x-0 top-0 h-[58%] origin-top [clip-path:polygon(0_0,100%_0,50%_100%)]" />

                <div
                    className="letter-envelope-letter absolute inset-x-[5%] bottom-[4%] z-10 overflow-hidden rounded-md bg-[var(--x-paper)] px-5 pt-5 text-center text-[var(--x-paper-ink)] shadow-[0_6px_18px_-6px_rgb(0_0_0/0.35)]"
                    inert={!isOpen}
                >
                    <p className="line-clamp-4 font-display text-sm leading-[1.35rem] italic">
                        {preview || 'Your letter goes in here'}
                    </p>
                    <button
                        type="button"
                        onClick={pullOut}
                        className="mt-3 inline-flex min-h-9 items-center rounded-full bg-[var(--x-paper-ink)] px-5 text-xs font-semibold text-[var(--x-paper)] transition hover:scale-105"
                    >
                        {editable
                            ? 'Read or edit letter'
                            : isLong
                              ? 'Read more'
                              : 'Open letter'}
                    </button>
                </div>

                <span className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-lg">
                    <span className="letter-envelope-side absolute inset-0 [clip-path:polygon(0_0,52%_54%,0_100%)]" />
                    <span className="letter-envelope-side absolute inset-0 [clip-path:polygon(100%_0,48%_54%,100%_100%)]" />
                    <span className="letter-envelope-pocket absolute inset-0 [clip-path:polygon(0_100%,50%_46%,100%_100%)]" />
                </span>

                <span className="letter-envelope-seal pointer-events-none absolute top-[56%] left-1/2 z-40 -mt-7 -ml-7 flex size-14 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#F3D98B,#C9A043_60%,#8E6B22)] shadow-[0_4px_10px_rgb(0_0_0/0.4)]">
                    <Heart
                        className="size-5 text-[#8E6B22]"
                        fill="currentColor"
                    />
                </span>

                <button
                    type="button"
                    onClick={toggle}
                    aria-expanded={isOpen}
                    aria-label={
                        isOpen ? 'Close the envelope' : 'Open the envelope'
                    }
                    className="absolute inset-0 z-50 cursor-pointer rounded-lg"
                />
            </div>
            <p className="mt-5 text-center text-sm text-[var(--x-muted)]">
                {isOpen
                    ? 'Tap the envelope to close it'
                    : editable
                      ? 'Tap the envelope to read or edit your letter'
                      : 'Tap to read'}
            </p>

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
                        <div className="letter-sheet relative mx-auto max-w-xl rounded-lg bg-[var(--x-paper)] px-6 py-10 text-[var(--x-paper-ink)] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)] sm:px-12 sm:py-14">
                            <DialogPrimitive.Close
                                aria-label="Put the letter back"
                                className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-full transition hover:bg-black/5"
                            >
                                <X className="size-5" />
                            </DialogPrimitive.Close>
                            <DialogPrimitive.Title className="pr-8 font-display text-3xl">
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
                                className="mt-5 space-y-4 font-display leading-relaxed break-words"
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
                            {experience.sender_name && (
                                <p className="mt-6 text-right font-script text-3xl">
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
