import * as React from "react";
import { cn } from "@/lib/utils";

/** Minimalist, text-free mouse capsule and cascading chevron scroll cue. */
export function ScrollCueSymbol({
  className,
  capsuleClassName,
}: {
  className?: string;
  capsuleClassName?: string;
}) {
  return (
    <span className={cn("flex flex-col items-center gap-1.5", className)}>
      <span
        className={cn(
          "flex h-8 w-[20px] items-start justify-center rounded-full border-[1.5px] border-current pt-[5px]",
          capsuleClassName,
        )}
      >
        <span className="block h-[6px] w-[2px] rounded-full bg-current animate-[lseScrollWheel_1.8s_cubic-bezier(0.22,1,0.36,1)_infinite] motion-reduce:animate-none" />
      </span>
      <span aria-hidden="true" className="flex flex-col items-center -space-y-1">
        <svg
          viewBox="0 0 12 7"
          className="h-1.5 w-2.5 animate-[lseScrollChevron_1.8s_ease-in-out_infinite] motion-reduce:animate-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M1 1l5 5 5-5" />
        </svg>
        <svg
          viewBox="0 0 12 7"
          className="h-1.5 w-2.5 animate-[lseScrollChevron_1.8s_ease-in-out_0.22s_infinite] motion-reduce:animate-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M1 1l5 5 5-5" />
        </svg>
      </span>
    </span>
  );
}
