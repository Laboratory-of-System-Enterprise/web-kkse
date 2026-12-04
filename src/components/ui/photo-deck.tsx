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

/* ---------- aspect helpers ---------- */

interface CardBox {
  width: number;
  height: number;
}

function fitCardBox(ratio: number, maxW: number, maxH: number): CardBox {
  const safeRatio = Math.max(0.45, Math.min(2.2, ratio || 1.45));
  let width = maxW;
  let height = width / safeRatio;
  if (height > maxH) {
    height = maxH;
    width = height * safeRatio;
  }
  return {
    width: Math.max(140, Math.round(width)),
    height: Math.max(140, Math.round(height)),
  };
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
  ariaLabel?: string;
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
  ownBox: CardBox;
  activeBox: CardBox;
  shuffleOffset: number;
  maxDrag: number;
  transition: TransitionState | null;
  locked: boolean;
  onMeasureRatio: (id: number, ratio: number) => void;
  onTriggerNext: (dir: 1 | -1) => void;
  onTriggerPrev: () => void;
}

function DeckCard({
  photo,
  id,
  depth,
  total,
  ownBox,
  activeBox,
  shuffleOffset,
  maxDrag,
  transition,
  locked,
  onMeasureRatio,
  onTriggerNext,
  onTriggerPrev,
}: DeckCardProps) {
  const isTop = depth === 0;
  const imgRef = React.useRef<HTMLImageElement>(null);
  const x = useMotionValue(0);
  const dragRotate = useTransform(x, [-220, 0, 220], [-9, 0, 9]);

  const isTransitionTarget = transition?.id === id;
  const phase = isTransitionTarget ? transition.phase : null;
  const dir = isTransitionTarget ? transition.dir : 1;

  const reportRatio = React.useCallback(
    (img: HTMLImageElement | null) => {
      if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
        onMeasureRatio(id, img.naturalWidth / img.naturalHeight);
      }
    },
    [id, onMeasureRatio],
  );

  React.useEffect(() => {
    if (imgRef.current?.complete) {
      reportRatio(imgRef.current);
    }
  }, [photo.src, reportRatio]);

  // Drive smooth per-card horizontal shuffle offset matching original timing (without interrupting in-flight easing).
  React.useEffect(() => {
    if (!isTransitionTarget) return;
    if (phase === "out") {
      animate(x, dir * shuffleOffset, { duration: 0.21, ease: [0.22, 1, 0.36, 1] });
    } else if (phase === "tuck" || phase === "land") {
      animate(x, 0, { duration: 0.36, ease: [0.16, 1, 0.3, 1] });
    } else if (phase === "pull") {
      animate(x, -shuffleOffset, { duration: 0.2, ease: [0.22, 1, 0.36, 1] });
    }
  }, [isTransitionTarget, phase, dir, shuffleOffset, x]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const { x: dx } = info.offset;
    const v = info.velocity.x;
    const flick = Math.abs(v) > 460 && Math.abs(dx) > 24 && Math.sign(v) === Math.sign(dx);
    if (Math.abs(dx) > Math.max(30, Math.round(maxDrag * 0.55)) || flick) {
      if (dx < 0) {
        onTriggerNext(-1);
      } else {
        animate(x, 0, { type: "spring", stiffness: 420, damping: 32 });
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
  const stackY = Math.min(depth, 3) * -14;
  const stackRotate = isTop ? 0 : TILT[depth % TILT.length];
  const stackOpacity =
    phase === "pull" || phase === "land" || phase === "out" || phase === "tuck"
      ? 1
      : depth > 2
        ? 0
        : 1;

  // Front & transitioning cards render at their exact uncropped natural proportions;
  // resting background cards align cleanly behind the active silhouette.
  const box = isTop || isTransitionTarget ? ownBox : activeBox;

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
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
      style={{ zIndex }}
      initial={false}
      animate={targetAnimate}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className={cn(
          "overflow-hidden rounded-[12px] border-[5px] sm:border-[6px] border-white bg-white shadow-[0_14px_32px_-12px_rgba(48,14,19,0.24)]",
          isTop && !locked
            ? "pointer-events-auto cursor-grab touch-pan-y active:cursor-grabbing"
            : "pointer-events-none",
        )}
        initial={false}
        animate={{ width: box.width, height: box.height }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{ x, rotate: dragRotate }}
        drag={isTop && !locked ? "x" : false}
        dragConstraints={{ left: -maxDrag, right: maxDrag }}
        dragElastic={0.12}
        dragMomentum={false}
        onDragEnd={isTop && !locked ? onDragEnd : undefined}
      >
        <img
          ref={imgRef}
          src={photo.src}
          alt={`${photo.title} — ${photo.place}`}
          draggable={false}
          onLoad={(e) => reportRatio(e.currentTarget)}
          className="h-full w-full rounded-[7px] object-cover"
        />
      </motion.div>
    </motion.div>
  );
}

/**
 * Interactive stacked photo-card deck whose card proportions adapt to each image's
 * natural aspect ratio (landscape, square, or portrait) without cropping.
 */
export function PhotoDeck({
  photos,
  heading = "Divisi & Peran Lab",
  ariaLabel,
  className,
}: PhotoDeckProps) {
  const [index, setIndex] = React.useState(0);
  const [ratios, setRatios] = React.useState<Record<number, number>>({});
  const [stageWidth, setStageWidth] = React.useState(400);
  const [transition, setTransition] = React.useState<TransitionState | null>(null);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const busyRef = React.useRef(false);
  const timersRef = React.useRef<ReturnType<typeof setTimeout>[]>([]);

  React.useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => {
      if (el.clientWidth > 0) setStageWidth(el.clientWidth);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  React.useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const handleMeasureRatio = React.useCallback((id: number, ratio: number) => {
    setRatios((prev) => {
      if (prev[id] && Math.abs(prev[id] - ratio) < 0.01) return prev;
      return { ...prev, [id]: ratio };
    });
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
      }, 610);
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
    }, 600);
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
  const isCompactStage = stageWidth < 400;
  const isMobileStage = stageWidth < 480;
  const maxW = isMobileStage
    ? Math.min(310, Math.max(204, Math.round(stageWidth * 0.74)))
    : Math.min(410, Math.max(190, Math.round(stageWidth * 0.65)));
  const maxH = isCompactStage ? 205 : isMobileStage ? 230 : 340;
  const activeBox = fitCardBox(ratios[index] ?? 1.45, maxW, maxH);
  // Compute horizontal shuffle headroom so cards perform full smooth side peel strictly inside the outer white card.
  const outerSidePad = isCompactStage ? 20 : stageWidth < 500 ? 32 : 56;
  const availableHalfSpan = Math.floor(stageWidth / 2) + outerSidePad - 12;
  const maxExcursion = Math.max(36, availableHalfSpan - Math.round((maxW * 0.94) / 2 + 14));
  const shuffleOffset = Math.min(148, maxExcursion);
  const maxDrag = Math.max(36, shuffleOffset - 12);

  return (
    <div
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel || heading || "Daftar kartu"}
      onKeyDown={onKeyDown}
      className={cn(
        "grid w-full grid-cols-1 items-center gap-5 sm:gap-8 overflow-hidden rounded-[22px] sm:rounded-[28px] border border-[#722F37]/15 bg-[#FFFDF9] p-5 sm:p-8 shadow-[0_18px_46px_-24px_rgba(48,14,19,0.28)] outline-none focus-visible:ring-2 focus-visible:ring-[#722F37]/30 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] md:gap-10 md:px-12 md:py-10 lg:gap-12 lg:px-14 lg:py-12",
        className,
      )}
    >
      {/* copy column */}
      <div className="flex min-w-0 h-full flex-col justify-between gap-4 sm:gap-6 md:py-2">
        {heading ? (
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#722F37]/55">
            {heading}
          </p>
        ) : null}

        <div className={cn("min-h-[120px] sm:min-h-[225px]", !heading && "my-auto pt-0.5 sm:pt-2")}>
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
                  className="text-[clamp(28px,7vw,38px)] sm:text-[clamp(40px,4vw,58px)] font-normal leading-[1.04] tracking-[0.005em] text-[#722F37]"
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
                className="mt-2 sm:mt-3 text-sm font-semibold text-[#722F37]/85 sm:text-[18px]"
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
                  className="mt-2 sm:mt-3 max-w-[46ch] text-[13px] leading-relaxed text-[#722F37]/70 sm:text-[15.5px]"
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

      {/* flexible deck stage */}
      <div
        ref={stageRef}
        className="relative mx-auto mt-0 h-[235px] w-full min-w-0 max-w-[640px] select-none sm:mt-2 sm:h-[380px] lg:h-[420px]"
      >
        {photos.map((photo, id) => {
          const depth = (id - index + photos.length) % photos.length;
          const ownBox = fitCardBox(ratios[id] ?? 1.45, maxW, maxH);
          return (
            <DeckCard
              key={id}
              photo={photo}
              id={id}
              depth={depth}
              total={photos.length}
              ownBox={ownBox}
              activeBox={activeBox}
              shuffleOffset={shuffleOffset}
              maxDrag={maxDrag}
              transition={transition}
              locked={transition !== null}
              onMeasureRatio={handleMeasureRatio}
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
