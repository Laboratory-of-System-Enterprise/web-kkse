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
  width: number;
  opacity: number;
}

interface TabItemProps {
  children: React.ReactNode;
  active: boolean;
  onSelect: () => void;
  onHover: (el: HTMLLIElement) => void;
}

const Tab = React.forwardRef<HTMLLIElement, TabItemProps>(function Tab(
  { children, active, onSelect, onHover },
  ref,
) {
  const localRef = React.useRef<HTMLLIElement | null>(null);

  const setRefs = React.useCallback(
    (node: HTMLLIElement | null) => {
      localRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  return (
    <li
      ref={setRefs}
      onMouseEnter={() => {
        if (localRef.current) onHover(localRef.current);
      }}
      className="relative z-10 block"
    >
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={active}
        className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 ${
          active ? "text-[#FAF5EA]" : "text-[#722F37]/80"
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
      className="pointer-events-none absolute bottom-1 top-1 z-0 rounded-full bg-[#722F37] shadow-sm"
    />
  );
}

/**
 * Interactive sliding-pill tab strip matching LSE Cream & Deep Wine styling,
 * where a spring-animated pill glides under the hovered or selected tab.
 */
export function SlideTabs<T extends string>({
  tabs,
  value,
  onValueChange,
  className,
}: SlideTabsProps<T>) {
  const [position, setPosition] = React.useState<CursorPosition>({
    left: 0,
    width: 0,
    opacity: 0,
  });
  const [hovered, setHovered] = React.useState<number | null>(null);
  const tabsRef = React.useRef<(HTMLLIElement | null)[]>([]);

  const selectedIndex = Math.max(
    0,
    tabs.findIndex((t) => t.value === value),
  );
  const highlighted = hovered ?? selectedIndex;

  const moveToElement = React.useCallback((el: HTMLLIElement | null | undefined) => {
    if (!el) return;
    const { width } = el.getBoundingClientRect();
    setPosition({
      left: el.offsetLeft,
      width,
      opacity: 1,
    });
  }, []);

  React.useEffect(() => {
    moveToElement(tabsRef.current[selectedIndex]);
  }, [selectedIndex, tabs.length, moveToElement]);

  return (
    <ul
      onMouseLeave={() => {
        setHovered(null);
        moveToElement(tabsRef.current[selectedIndex]);
      }}
      className={`relative mx-auto flex w-fit items-center rounded-full border border-[#722F37]/20 bg-[#FAF5EA]/90 p-1 shadow-xs ${
        className ?? ""
      }`}
    >
      {tabs.map((tab, i) => (
        <Tab
          key={tab.value}
          ref={(el) => {
            tabsRef.current[i] = el;
          }}
          active={highlighted === i}
          onHover={(el) => {
            setHovered(i);
            moveToElement(el);
          }}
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
