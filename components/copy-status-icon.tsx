
"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Copy, X } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

type CopyStatus = "idle" | "copied" | "error";

export default function CopyStatusIcon({
  status,
  className = "",
}: {
  status: CopyStatus;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex size-3.5 shrink-0 ${className}`}
    >
      <AnimatePresence initial={false}>
        <motion.span
          key={status}
          className={`absolute inset-0 inline-flex items-center justify-center ${
            status === "copied"
              ? "text-green-500"
              : status === "error"
                ? "text-destructive"
                : ""
          }`}
          initial={
            reducedMotion
              ? { opacity: 1 }
              : { opacity: 0, scale: 0.5, rotate: -12 }
          }
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.7 }
          }
          transition={
            reducedMotion
              ? { duration: 0 }
              : {
                  type: "spring",
                  stiffness: 500,
                  damping: 25,
                  mass: 0.6,
                }
          }
        >
          {status === "copied" ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-full"
            >
              <motion.path
                d="M5 14L8.5 17.5L19 6.5"
                initial={{ pathLength: reducedMotion ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.25, ease: EASE, delay: 0.05 }
                }
              />
            </svg>
          ) : status === "error" ? (
            <X className="size-full" />
          ) : (
            <Copy className="size-full" />
          )}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
