"use client";

import * as React from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
  type PanInfo,
} from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/* ---------- odometer ---------- */

function Reel({ digit, lh }: { digit: number; lh: number }) {
  return (
    <span className="inline-block overflow-hidden align-top" style={{ height: lh }}>
      <motion.span
        className="flex flex-col"
        initial={false}
        animate={{ y: -digit * lh }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      >
        {Array.from({ length: 10 }).map((_, d) => (
          <span key={d} className="block text-center" style={{ height: lh, lineHeight: `${lh}px` }}>
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function Odometer({ value, size = 15, pad = 2 }: { value: number; size?: number; pad?: number }) {
  const lh = Math.round(size * 1.2);
  const chars = String(value).padStart(pad, "0").split("");
  return (
    <span
      className="inline-flex tabular-nums"
      style={{ fontSize: size, height: lh }}
      role="img"
      aria-label={String(value)}
    >
      <span aria-hidden className="inline-flex select-none">
        {chars.map((c, i) => (
          <Reel key={chars.length - i} digit={Number(c)} lh={lh} />
        ))}
      </span>
    </span>
  );
}

/* ---------- deck ---------- */

export interface DeckPhoto {
  src: string;
  title: string;
  place: string;
  note?: string;
}

export interface PhotoDeckProps {
  photos: DeckPhoto[];
  heading?: string;
  className?: string;
}

const TILT = [-2.5, 3, -4, 2];

interface TransitionState {
  id: number;
  dir: 1 | -1;
  phase: "out" | "tuck" | "pull" | "land";
}

interface DeckCardProps {
  photo: DeckPhoto;
  id: number;
  depth: number;
  total: number;
  transition: TransitionState | null;
  locked: boolean;
  onTriggerNext: (dir: 1 | -1) => void;
  onTriggerPrev: () => void;
}

function DeckCard({
  photo,
  id,
  depth,
  total,
  transition,
  locked,
  onTriggerNext,
  onTriggerPrev,
}: DeckCardProps) {
  const isTop = depth === 0;
  const x = useMotionValue(0);
  const dragRotate = useTransform(x, [-220, 0, 220], [-9, 0, 9]);

  const isTransitionTarget = transition?.id === id;
  const phase = isTransitionTarget ? transition.phase : null;
  const dir = isTransitionTarget ? transition.dir : 1;

  // Drive smooth per-card horizontal shuffle offset without throwing off-screen.
  React.useEffect(() => {
    if (!isTransitionTarget) return;
    if (phase === "out") {
      animate(x, dir * 155, { duration: 0.21, ease: [0.22, 1, 0.36, 1] });
    } else if (phase === "tuck" || phase === "land") {
      animate(x, 0, { duration: 0.36, ease: [0.16, 1, 0.3, 1] });
    } else if (phase === "pull") {
      animate(x, -155, { duration: 0.2, ease: [0.22, 1, 0.36, 1] });
    }
  }, [isTransitionTarget, phase, dir, x]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const { x: dx } = info.offset;
    const v = info.velocity.x;
    const flick = Math.abs(v) > 520 && Math.abs(dx) > 32 && Math.sign(v) === Math.sign(dx);
    if (Math.abs(dx) > 85 || flick) {
      if (dx < 0) {
        onTriggerNext(-1);
      } else {
        onTriggerPrev();
      }
    } else {
      animate(x, 0, { type: "spring", stiffness: 420, damping: 32 });
    }
  };

  // Compute z-index so outgoing cards stay above until they clear the front,
  // then cleanly tuck behind the advancing stack.
  let zIndex = total - depth;
  if (phase === "out" || phase === "land") {
    zIndex = total + 5;
  } else if (phase === "tuck" || phase === "pull") {
    zIndex = 0;
  }

  const stackScale = Math.max(0.84, 1 - Math.min(depth, 3) * 0.045);
  const stackY = Math.min(depth, 3) * -15;
  const stackRotate = isTop ? 0 : TILT[depth % TILT.length];
  const stackOpacity =
    phase === "pull" || phase === "land" || phase === "out" || phase === "tuck"
      ? 1
      : depth > 2
        ? 0
        : 1;

  const targetAnimate =
    phase === "out"
      ? { scale: 0.94, y: -10, rotate: dir * 6, opacity: 1 }
      : phase === "pull"
        ? { scale: 0.94, y: -14, rotate: -6, opacity: 1 }
        : {
            scale: stackScale,
            y: stackY,
            rotate: stackRotate,
            opacity: stackOpacity,
          };

  return (
    <motion.div
      className={cn("absolute inset-0", (!isTop || locked) && "pointer-events-none")}
      style={{ zIndex }}
      initial={false}
      animate={targetAnimate}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className={cn(
          "h-full w-full overflow-hidden rounded-[12px] border-[6px] border-white bg-white shadow-[0_14px_32px_-12px_rgba(48,14,19,0.24)]",
          isTop && !locked && "cursor-grab touch-pan-y active:cursor-grabbing",
        )}
        style={{ x, rotate: dragRotate }}
        drag={isTop && !locked ? "x" : false}
        dragConstraints={{ left: -175, right: 175 }}
        dragElastic={0.2}
        dragMomentum={false}
        onDragEnd={isTop && !locked ? onDragEnd : undefined}
      >
        <img
          src={photo.src}
          alt={`${photo.title} — ${photo.place}`}
          draggable={false}
          className="h-full w-full rounded-[7px] object-cover"
        />
      </motion.div>
    </motion.div>
  );
}

/**
 * Interactive stacked photo-card deck where the active card cycles cleanly to the back
 * while the next card steps forward.
 */
export function PhotoDeck({ photos, heading = "Divisi & Peran Lab", className }: PhotoDeckProps) {
  const [index, setIndex] = React.useState(0);
  const [transition, setTransition] = React.useState<TransitionState | null>(null);
  const busyRef = React.useRef(false);
  const timersRef = React.useRef<ReturnType<typeof setTimeout>[]>([]);

  React.useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const schedule = React.useCallback((fn: () => void, ms: number) => {
    const t = setTimeout(fn, ms);
    timersRef.current.push(t);
  }, []);

  const next = React.useCallback(
    (dir: 1 | -1 = 1) => {
      if (busyRef.current || photos.length <= 1) return;
      busyRef.current = true;
      const outgoingId = index;
      const nextIndex = (index + 1) % photos.length;

      setTransition({ id: outgoingId, dir, phase: "out" });

      schedule(() => {
        setIndex(nextIndex);
        setTransition({ id: outgoingId, dir, phase: "tuck" });
      }, 210);

      schedule(() => {
        setTransition(null);
        busyRef.current = false;
      }, 590);
    },
    [index, photos.length, schedule],
  );

  const prev = React.useCallback(() => {
    if (busyRef.current || photos.length <= 1) return;
    busyRef.current = true;
    const incomingId = (index - 1 + photos.length) % photos.length;

    setTransition({ id: incomingId, dir: -1, phase: "pull" });

    schedule(() => {
      setIndex(incomingId);
      setTransition({ id: incomingId, dir: -1, phase: "land" });
    }, 200);

    schedule(() => {
      setTransition(null);
      busyRef.current = false;
    }, 580);
  }, [index, photos.length, schedule]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next(1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  const current = photos[index];

  return (
    <div
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label={heading}
      onKeyDown={onKeyDown}
      className={cn(
        "grid w-full grid-cols-1 items-center gap-8 rounded-[18px] border border-[#722F37]/15 bg-[#FFFDF9] p-6 shadow-[0_16px_40px_-24px_rgba(48,14,19,0.28)] outline-none focus-visible:ring-2 focus-visible:ring-[#722F37]/30 md:grid-cols-[1.05fr_0.95fr] md:gap-10 md:px-12 md:py-8",
        className,
      )}
    >
      {/* copy column */}
      <div className="flex h-full flex-col justify-between gap-8 md:py-3">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#722F37]/55">
          {heading}
        </p>

        <div className="min-h-[210px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial="hidden"
              animate="show"
              exit="exit"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } }, exit: {} }}
            >
              <div className="overflow-hidden pb-1">
                <motion.h3
                  className="text-[clamp(30px,3.3vw,46px)] font-bold leading-[1.06] tracking-[-0.03em] text-[#722F37]"
                  variants={{
                    hidden: { y: "100%" },
                    show: { y: "0%", transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
                    exit: { y: "-100%", transition: { duration: 0.22, ease: [0.42, 0, 1, 1] } },
                  }}
                >
                  {current.title}
                </motion.h3>
              </div>
              <motion.p
                className="mt-3 text-[16px] font-semibold text-[#722F37]/85 sm:text-[17px]"
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
                  exit: { opacity: 0, transition: { duration: 0.16 } },
                }}
              >
                {current.place}
              </motion.p>
              {current.note && (
                <motion.p
                  className="mt-3 max-w-[42ch] text-[14px] leading-relaxed text-[#722F37]/70 sm:text-[15px]"
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
                    exit: { opacity: 0, transition: { duration: 0.16 } },
                  }}
                >
                  {current.note}
                </motion.p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-1.5 font-mono text-[15px] font-semibold text-[#722F37]">
            <Odometer value={index + 1} />
            <span className="text-[#722F37]/35">/</span>
            <span className="tabular-nums text-[#722F37]/40">
              {String(photos.length).padStart(2, "0")}
            </span>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Sebelumnya"
              className="grid size-11 place-items-center rounded-[10px] border border-[#722F37]/15 bg-[#FAF5EA] text-[#722F37] transition-colors hover:bg-[#EFDFBB]/65"
            >
              <ArrowLeft className="size-[18px]" strokeWidth={1.7} />
            </button>
            <button
              type="button"
              onClick={() => next(1)}
              aria-label="Berikutnya"
              className="grid size-11 place-items-center rounded-[10px] bg-[#722F37] text-[#FAF5EA] transition-colors hover:bg-[#5B232A]"
            >
              <ArrowRight className="size-[18px]" strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </div>

      {/* deck */}
      <div className="relative mx-auto mt-4 aspect-[4/5] w-full max-w-[300px] select-none sm:max-w-[325px] md:mt-5">
        {photos.map((photo, id) => {
          const depth = (id - index + photos.length) % photos.length;
          return (
            <DeckCard
              key={id}
              photo={photo}
              id={id}
              depth={depth}
              total={photos.length}
              transition={transition}
              locked={transition !== null}
              onTriggerNext={next}
              onTriggerPrev={prev}
            />
          );
        })}
      </div>
    </div>
  );
}

export default PhotoDeck;
