"use client";

import * as React from "react";
import { motion } from "motion/react";

export interface SlideTabItem<T extends string = string> {
  value: T;
  label: React.ReactNode;
  icon?: React.ReactNode;
}

export interface SlideTabsProps<T extends string = string> {
  tabs: readonly SlideTabItem<T>[];
  value: T;
  onValueChange: (value: T) => void;
  className?: string;
}

interface CursorPosition {
  left: number;
  top: number;
  width: number;
  height: number;
  opacity: number;
}

interface TabItemProps {
  children: React.ReactNode;
  active: boolean;
  onSelect: () => void;
}

const Tab = React.forwardRef<HTMLLIElement, TabItemProps>(function Tab(
  { children, active, onSelect },
  ref,
) {
  return (
    <li ref={ref} className="relative z-10 block">
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={active}
        className={`flex max-w-full cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 py-1.5 text-center text-[11px] leading-tight sm:px-3.5 sm:text-xs font-semibold transition-colors duration-150 ${
          active
            ? "text-[#FAF5EA]"
            : "text-[#722F37]/75 hover:bg-[#722F37]/[0.07] hover:text-[#722F37]"
        }`}
      >
        {children}
      </button>
    </li>
  );
});

function Cursor({ position }: { position: CursorPosition }) {
  return (
    <motion.li
      aria-hidden="true"
      animate={{ ...position }}
      transition={{ type: "spring", stiffness: 420, damping: 34 }}
      className="pointer-events-none absolute top-0 left-0 z-0 rounded-full bg-[#722F37] shadow-sm"
    />
  );
}

/**
 * Interactive sliding-pill tab strip matching LSE Cream & Deep Wine styling,
 * where the spring-animated pill glides strictly when a tab is clicked.
 */
export function SlideTabs<T extends string>({
  tabs,
  value,
  onValueChange,
  className,
}: SlideTabsProps<T>) {
  const [position, setPosition] = React.useState<CursorPosition>({
    left: 0,
    top: 4,
    width: 0,
    height: 0,
    opacity: 0,
  });
  const listRef = React.useRef<HTMLUListElement>(null);
  const tabsRef = React.useRef<(HTMLLIElement | null)[]>([]);

  const selectedIndex = Math.max(
    0,
    tabs.findIndex((t) => t.value === value),
  );

  const moveToSelected = React.useCallback(() => {
    const el = tabsRef.current[selectedIndex];
    if (!el) return;
    setPosition({
      left: el.offsetLeft,
      top: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
      opacity: 1,
    });
  }, [selectedIndex]);

  React.useEffect(() => {
    moveToSelected();
    const list = listRef.current;
    if (!list) return;
    const ro = new ResizeObserver(moveToSelected);
    ro.observe(list);
    return () => ro.disconnect();
  }, [moveToSelected, tabs.length]);

  return (
    <ul
      ref={listRef}
      className={`relative mx-auto flex w-fit max-w-full flex-wrap items-center justify-center rounded-2xl sm:rounded-full border border-[#722F37]/15 bg-[#EFE0C1]/70 p-1 shadow-xs ${
        className ?? ""
      }`}
    >
      {tabs.map((tab, i) => (
        <Tab
          key={tab.value}
          ref={(el) => {
            tabsRef.current[i] = el;
          }}
          active={selectedIndex === i}
          onSelect={() => onValueChange(tab.value)}
        >
          {tab.icon}
          <span>{tab.label}</span>
        </Tab>
      ))}

      <Cursor position={position} />
    </ul>
  );
}

export default SlideTabs;
