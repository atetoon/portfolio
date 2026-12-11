
"use client";

import { useEffect, useRef } from "react";

export default function FrameGutters() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const gutters = [leftRef.current, rightRef.current].filter(
      (element): element is HTMLDivElement => element !== null
    );

    const handlePointerMove = (event: PointerEvent) => {
      gutters.forEach((gutter) => {
        const rect = gutter.getBoundingClientRect();
        const isInside =
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom;

        gutter.style.setProperty(
          "--gutter-x",
          `${event.clientX - rect.left}px`
        );
        gutter.style.setProperty(
          "--gutter-y",
          `${event.clientY - rect.top}px`
        );

        gutter.style.setProperty("--gutter-lit", isInside ? "1" : "0");
      });
    };

    const handlePointerLeave = () => {
      gutters.forEach((gutter) => {
        gutter.style.setProperty("--gutter-lit", "0");
      });
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden lg:block"
    >
      {[leftRef, rightRef].map((ref, index) => (
        <div
          key={index}
          ref={ref}
          className={`frame-gutter absolute inset-y-0 ${
            index === 0 ? "left-0" : "right-0"
          }`}
        >
          <div className="frame-gutter-dots absolute inset-0" />
          <div className="frame-gutter-dots-lit absolute inset-0" />
        </div>
      ))}
    </div>
  );
}
