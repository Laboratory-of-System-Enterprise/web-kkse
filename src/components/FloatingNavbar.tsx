"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu } from "lucide-react";

const NAV_LINKS = [
  { id: "tentang-lab", label: "Tentang" },
  { id: "kegiatan-lab", label: "Kegiatan" },
  { id: "modul-praktikum", label: "Praktikum" },
  { id: "divisi-lab", label: "Divisi" },
  { id: "tim-asisten", label: "Asisten" },
  { id: "kontak", label: "Kontak", highlighted: true },
] as const;

const navVariants = {
  expanded: {
    y: 0,
    opacity: 1,
    width: "auto",
    transition: {
      opacity: { duration: 0.22 },
      type: "spring" as const,
      damping: 20,
      stiffness: 300,
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
  collapsed: {
    y: 0,
    opacity: 1,
    width: "2.75rem",
    transition: {
      type: "spring" as const,
      damping: 20,
      stiffness: 300,
      when: "afterChildren" as const,
      staggerChildren: 0.035,
      staggerDirection: -1,
    },
  },
};

const logoVariants = {
  expanded: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: { type: "spring" as const, damping: 16 },
  },
  collapsed: {
    opacity: 0,
    x: -20,
    rotate: -180,
    transition: { duration: 0.22 },
  },
};

const itemVariants = {
  expanded: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { type: "spring" as const, damping: 16 },
  },
  collapsed: {
    opacity: 0,
    x: -16,
    scale: 0.95,
    transition: { duration: 0.16 },
  },
};

const menuIconVariants = {
  expanded: {
    opacity: 0,
    scale: 0.78,
    transition: { duration: 0.16 },
  },
  collapsed: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring" as const, damping: 16, stiffness: 300, delay: 0.1 },
  },
};

function CompactToggleIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className="size-4 text-[#EFDFBB]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line
        x1="3"
        y1={open ? "10" : "5"}
        x2="17"
        y2={open ? "10" : "5"}
        className="transition-all duration-200"
        transform={open ? "rotate(45 10 10)" : undefined}
      />
      <line
        x1="3"
        y1="10"
        x2="17"
        y2="10"
        className="transition-opacity duration-150"
        opacity={open ? 0 : 1}
      />
      <line
        x1="3"
        y1={open ? "10" : "15"}
        x2="17"
        y2={open ? "10" : "15"}
        className="transition-all duration-200"
        transform={open ? "rotate(-45 10 10)" : undefined}
      />
    </svg>
  );
}

const ZONE_SURFACE_CLASS = {
  hero: "border-[#EFDFBB]/20 bg-[#180709]/90 text-[#FAF5EA] shadow-[0_14px_34px_-10px_rgba(20,6,8,0.48)] backdrop-blur-md",
  light: "border-[#D8C398]/40 bg-[#722F37]/95 text-[#FAF5EA] shadow-[0_14px_34px_-10px_rgba(78,29,35,0.42)] backdrop-blur-md",
  footer: "border-[#EFDFBB]/30 bg-[#3D1419]/95 text-[#FAF5EA] shadow-[0_14px_34px_-10px_rgba(20,6,8,0.5)] backdrop-blur-md",
} as const;

type SurfaceZone = keyof typeof ZONE_SURFACE_CLASS;

export default function FloatingNavbar() {
  const [heroVisible, setHeroVisible] = React.useState(false);
  const [expanded, setExpanded] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [isCompact, setIsCompact] = React.useState(false);
  const [curtainReady, setCurtainReady] = React.useState(false);
  const [activeId, setActiveId] = React.useState<string>("");
  const [surfaceZone, setSurfaceZone] = React.useState<SurfaceZone>("hero");

  const probeRef = React.useRef<HTMLDivElement | null>(null);
  const compactNavRef = React.useRef<HTMLDivElement | null>(null);
  const lastYRef = React.useRef(0);
  const collapsePointRef = React.useRef(0);
  const curtainReadyRef = React.useRef(false);
  const heroVisibleRef = React.useRef(false);
  const expandedRef = React.useRef(false);
  const surfaceZoneRef = React.useRef<SurfaceZone>("hero");
  const activeIdRef = React.useRef<string>("");

  const setHeroVisibleSync = React.useCallback((next: boolean) => {
    if (heroVisibleRef.current === next) return;
    heroVisibleRef.current = next;
    setHeroVisible(next);
  }, []);

  const setExpandedSync = React.useCallback((next: boolean) => {
    if (expandedRef.current === next) return;
    expandedRef.current = next;
    setExpanded(next);
  }, []);

  React.useEffect(() => {
    if (typeof window === "undefined") return;

    if (window.scrollY > 10) {
      setHeroVisibleSync(true);
      curtainReadyRef.current = true;
      setCurtainReady(true);
      setExpandedSync(window.scrollY <= 110);
    }

    const onTearOpen = (e: Event) => {
      const open = Number((e as CustomEvent<number>).detail ?? 0);
      const scrolled = window.scrollY > 10;

      // Hamburger stays hidden while the cream onboarding curtain is closed,
      // becomes visible behind the parting paper once tearing opens Hero,
      // and expands into the full navbar the moment the tear animation completes.
      setHeroVisibleSync(open > 0.005 || scrolled);

      if (open >= 0.99 || scrolled) {
        if (!curtainReadyRef.current) {
          curtainReadyRef.current = true;
          setCurtainReady(true);
          setExpandedSync(window.scrollY <= 110);
        }
      } else if (open < 0.985 && window.scrollY <= 2) {
        if (curtainReadyRef.current) {
          curtainReadyRef.current = false;
          setCurtainReady(false);
          setExpandedSync(false);
          setMobileOpen((prev) => (prev ? false : prev));
        }
      }
    };

    window.addEventListener("lse-tear-open", onTearOpen);
    return () => window.removeEventListener("lse-tear-open", onTearOpen);
  }, [setExpandedSync, setHeroVisibleSync]);

  React.useLayoutEffect(() => {
    const checkFit = () => {
      const vw = window.innerWidth;
      if (vw < 1024) {
        setIsCompact(true);
        return;
      }
      const probeW = probeRef.current?.getBoundingClientRect().width ?? 400;
      // Clear Hero's centered 300px Cream Notch without collision
      const leftZoneAvail = vw / 2 - 150 - 32 - 16;
      setIsCompact(probeW > leftZoneAvail);
    };
    checkFit();
    let active = true;
    document.fonts?.ready?.then(() => {
      if (active) checkFit();
    });
    window.addEventListener("resize", checkFit, { passive: true });
    return () => {
      active = false;
      window.removeEventListener("resize", checkFit);
    };
  }, []);

  React.useEffect(() => {
    let rafId = 0;
    let tentangEl: HTMLElement | null = null;
    let footerEl: HTMLElement | null = null;
    const sectionEls: Array<HTMLElement | null> = new Array(NAV_LINKS.length).fill(null);

    const resolveTargets = () => {
      if (!tentangEl || !tentangEl.isConnected) {
        tentangEl = document.getElementById("tentang-lab");
      }
      if (!footerEl || !footerEl.isConnected) {
        footerEl = document.getElementById("footer");
      }
      for (let i = 0; i < NAV_LINKS.length; i++) {
        const cached = sectionEls[i];
        if (!cached || !cached.isConnected) {
          sectionEls[i] = document.getElementById(NAV_LINKS[i].id);
        }
      }
    };

    const syncScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      const last = lastYRef.current;

      if (y > 10) {
        setHeroVisibleSync(true);
        if (!curtainReadyRef.current) {
          curtainReadyRef.current = true;
          setCurtainReady(true);
        }
      }

      if (curtainReadyRef.current) {
        let nextExpanded = expandedRef.current;
        if (y > 0) {
          if (y <= 110) {
            nextExpanded = true;
          } else if (nextExpanded && y > last && y > 150) {
            collapsePointRef.current = y;
            nextExpanded = false;
          } else if (!nextExpanded && y < last && collapsePointRef.current - y > 80) {
            nextExpanded = true;
          }
        } else if (last > 0) {
          nextExpanded = true;
        }
        setExpandedSync(nextExpanded);
      }

      lastYRef.current = y;
      if (Math.abs(y - last) > 0.5) {
        setMobileOpen((prev) => (prev ? false : prev));
      }

      resolveTargets();
      const navCenterViewportY = 46;
      const tentangTop = tentangEl ? tentangEl.getBoundingClientRect().top : Number.POSITIVE_INFINITY;
      const footerTop = footerEl ? footerEl.getBoundingClientRect().top : Number.POSITIVE_INFINITY;

      const nextZone: SurfaceZone =
        footerTop <= navCenterViewportY
          ? "footer"
          : tentangTop <= navCenterViewportY
            ? "light"
            : "hero";

      if (nextZone !== surfaceZoneRef.current) {
        surfaceZoneRef.current = nextZone;
        setSurfaceZone(nextZone);
      }

      const probeViewportY = 200;
      let currentActive = "";
      if (tentangTop <= probeViewportY) {
        for (let i = 0; i < NAV_LINKS.length; i++) {
          const el = sectionEls[i];
          if (el && el.getBoundingClientRect().top <= probeViewportY) {
            currentActive = NAV_LINKS[i].id;
          }
        }
      }
      if (currentActive !== activeIdRef.current) {
        activeIdRef.current = currentActive;
        setActiveId(currentActive);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncScroll);
      }
    };

    syncScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [setExpandedSync, setHeroVisibleSync]);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (compactNavRef.current && !compactNavRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [mobileOpen]);

  const jumpTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setMobileOpen(false);

    if (id === "beranda") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    window.dispatchEvent(new CustomEvent("lse-jump-anchor", { detail: id }));
  };

  return (
    <>
      {/* Hidden measurement probe matching exact expanded desktop pill geometry */}
      <div
        ref={probeRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 -top-[9999px] flex h-11 items-center whitespace-nowrap opacity-0"
      >
        <div className="flex items-center pl-2 pr-3.5">
          <span className="size-7" />
        </div>
        <div className="flex items-center gap-0.5 pr-1.5">
          {NAV_LINKS.map((link) => (
            <span
              key={link.id}
              className={`text-[10px] font-bold uppercase tracking-[0.11em] ${
                "highlighted" in link && link.highlighted ? "ml-1 px-3.5 py-1.5" : "px-2 py-1.5"
              }`}
            >
              {link.label}
            </span>
          ))}
        </div>
      </div>

      {/* Left-Anchored Floating Morphing Navbar (sits below z-[60] tear curtain so it never appears outside onboarding) */}
      <div
        aria-hidden={!heroVisible}
        className={`pointer-events-none fixed left-3.5 top-3.5 sm:left-8 sm:top-5 z-50 flex flex-col items-start transition-opacity duration-200 ${
          heroVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <AnimatePresence mode="wait">
          {!isCompact ? (
            <motion.nav
              key="desktop-left-nav"
              aria-label="Navigasi utama"
              initial={false}
              animate={expanded ? "expanded" : "collapsed"}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
              variants={navVariants}
              whileHover={expanded ? undefined : { scale: 1.07 }}
              whileTap={expanded ? undefined : { scale: 0.95 }}
              onClick={(e) => {
                if (!expanded) {
                  e.preventDefault();
                  setExpanded(true);
                }
              }}
              className={`relative flex h-11 items-center overflow-hidden rounded-full border transition-colors duration-300 ${ZONE_SURFACE_CLASS[surfaceZone]} ${
                heroVisible ? "pointer-events-auto" : "pointer-events-none"
              } ${!expanded ? "justify-center cursor-pointer" : ""}`}
            >
              <motion.a
                href="#beranda"
                onClick={jumpTo("beranda")}
                variants={logoVariants}
                tabIndex={heroVisible && expanded ? 0 : -1}
                aria-label="Laboratory of System Enterprise"
                className={`flex shrink-0 items-center pl-2 pr-3.5 ${!expanded ? "pointer-events-none" : ""}`}
              >
                <span className="flex size-7 items-center justify-center rounded-full bg-[#EFDFBB] p-1 shadow-inner">
                  <img
                    src="/images/lse-logo.png"
                    alt="Logo LSE"
                    className="h-full w-full object-contain"
                  />
                </span>
              </motion.a>

              <motion.div
                variants={{
                  expanded: {
                    transition: { staggerChildren: 0.045, delayChildren: 0.08 },
                  },
                  collapsed: {
                    transition: { staggerChildren: 0.03, staggerDirection: -1 },
                  },
                }}
                className={`flex items-center gap-0.5 pr-1.5 ${!expanded ? "pointer-events-none" : ""}`}
              >
                {NAV_LINKS.map((link) => {
                  const isHighlighted = "highlighted" in link && link.highlighted;
                  const isActive = activeId === link.id;
                  return (
                    <motion.a
                      key={link.id}
                      href={`#${link.id}`}
                      variants={itemVariants}
                      tabIndex={heroVisible && expanded ? 0 : -1}
                      onClick={jumpTo(link.id)}
                      className={
                        isHighlighted
                          ? "ml-1 whitespace-nowrap rounded-full bg-[#EFDFBB] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.11em] text-[#4E1D23] shadow-sm transition-colors hover:bg-[#FAF5EA]"
                          : `whitespace-nowrap rounded-full px-2 py-1.5 text-[10px] font-bold uppercase tracking-[0.11em] transition-colors ${
                              isActive
                                ? surfaceZone === "light"
                                  ? "bg-[#4E1D23] text-[#FAF5EA] ring-1 ring-[#EFDFBB]/30"
                                  : "bg-[#722F37] text-[#FAF5EA] ring-1 ring-[#EFDFBB]/25"
                                : "text-[#EFDFBB]/90 hover:bg-[#FAF5EA]/15 hover:text-[#FAF5EA]"
                            }`
                      }
                    >
                      {link.label}
                    </motion.a>
                  );
                })}
              </motion.div>

              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <motion.div variants={menuIconVariants} animate={expanded ? "expanded" : "collapsed"}>
                  <Menu className="size-[18px] text-[#EFDFBB]" strokeWidth={2.2} />
                </motion.div>
              </div>
            </motion.nav>
          ) : (
            <motion.div
              ref={compactNavRef}
              key="compact-left-nav"
              initial={false}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
              className={`flex flex-col items-start ${heroVisible ? "pointer-events-auto" : "pointer-events-none"}`}
            >
              <motion.button
                type="button"
                layout
                transition={{ type: "spring", damping: 20, stiffness: 280 }}
                tabIndex={heroVisible ? 0 : -1}
                onClick={() => setMobileOpen((o) => !o)}
                aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
                aria-expanded={mobileOpen}
                className={`flex h-10 sm:h-11 items-center rounded-full border transition-colors duration-300 ${ZONE_SURFACE_CLASS[surfaceZone]} ${
                  curtainReady ? "gap-2 px-2.5 sm:px-3" : "w-10 sm:w-11 justify-center p-0"
                }`}
              >
                {curtainReady ? (
                  <>
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#EFDFBB] p-1">
                      <img
                        src="/images/lse-logo.png"
                        alt="Logo LSE"
                        className="h-full w-full object-contain"
                      />
                    </span>
                    <span className="h-3.5 w-px shrink-0 bg-[#EFDFBB]/25" aria-hidden="true" />
                    <CompactToggleIcon open={mobileOpen} />
                  </>
                ) : (
                  <CompactToggleIcon open={mobileOpen} />
                )}
              </motion.button>

              <AnimatePresence>
                {mobileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ type: "spring", damping: 20, stiffness: 300 }}
                    className={`mt-2 w-52 overflow-hidden rounded-2xl border transition-colors duration-300 ${ZONE_SURFACE_CLASS[surfaceZone]}`}
                  >
                    {NAV_LINKS.map((link, idx) => {
                      const isHighlighted = "highlighted" in link && link.highlighted;
                      const isActive = activeId === link.id;
                      return (
                        <motion.a
                          key={link.id}
                          href={`#${link.id}`}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.04 * idx, type: "spring", damping: 16 }}
                          onClick={jumpTo(link.id)}
                          className={`flex items-center border-b border-[#EFDFBB]/10 px-4 py-3 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors last:border-0 ${
                            isHighlighted
                              ? "bg-[#EFDFBB] text-[#4E1D23] hover:bg-[#FAF5EA]"
                              : isActive
                                ? surfaceZone === "light"
                                  ? "bg-[#4E1D23] text-[#FAF5EA]"
                                  : "bg-[#722F37] text-[#FAF5EA]"
                                : "text-[#EFDFBB]/90 hover:bg-[#FAF5EA]/15 hover:text-[#FAF5EA]"
                          }`}
                        >
                          {link.label}
                        </motion.a>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
