"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { easeOutExpo, fadeUp, staggerShow, titleMask, viewOnce } from "@/lib/motion";

export function SectionHeader({
  title,
  subtitle,
  description,
}: {
  title: string;
  subtitle?: string;
  description?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="mx-auto mb-10 max-w-3xl text-center md:mb-14"
      initial="hidden"
      whileInView="show"
      viewport={viewOnce}
      variants={reduce ? undefined : staggerShow(0.12)}
    >
      <div className="overflow-hidden py-1">
        <motion.h2
          className="text-3xl font-semibold tracking-tight text-white md:text-5xl"
          variants={reduce ? undefined : titleMask}
        >
          {title}
        </motion.h2>
      </div>
      <motion.span
        className="mx-auto mt-5 block h-px w-12 bg-brand"
        variants={
          reduce
            ? undefined
            : {
                hidden: { scaleX: 0, opacity: 0 },
                show: {
                  scaleX: 1,
                  opacity: 1,
                  transition: { duration: 0.7, ease: easeOutExpo },
                },
              }
        }
      />
      {subtitle ? (
        <motion.p
          className="mt-4 text-base text-brand-soft md:text-lg"
          variants={reduce ? undefined : fadeUp(0, 0.7)}
        >
          {subtitle}
        </motion.p>
      ) : null}
      {description ? (
        <motion.p
          className="mt-4 text-sm leading-7 text-white/60 md:text-base"
          variants={reduce ? undefined : fadeUp(0, 0.75)}
        >
          {description}
        </motion.p>
      ) : null}
    </motion.div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className ? `${className} overflow-visible` : "overflow-visible"}
      initial={reduce ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewOnce}
      transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : delay, ease: easeOutExpo }}
    >
      {children}
    </motion.div>
  );
}
