import type { Transition, Variants } from "framer-motion";

export const easeOutExpo = [0.22, 1, 0.36, 1] as const;

export const viewOnce = {
  once: true,
  amount: 0.28,
  margin: "0px 0px -10% 0px",
} as const;

export const fadeUp = (delay = 0, duration = 0.8): Variants => ({
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration, delay, ease: easeOutExpo },
  },
});

export const titleMask: Variants = {
  hidden: { y: "115%" },
  show: {
    y: "0%",
    transition: { duration: 0.95, ease: easeOutExpo },
  },
};

export const staggerShow = (stagger = 0.1, delayChildren = 0.04): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

export const springSoft: Transition = {
  duration: 0.8,
  ease: easeOutExpo,
};
