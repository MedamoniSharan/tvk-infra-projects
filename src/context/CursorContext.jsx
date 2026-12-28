import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import gsap from "gsap";

const CursorContext = createContext({
  cursorActive: false,
  setCursorActive: () => {},
});

export function useCursor() {
  return useContext(CursorContext);
}

export function CursorProvider({ children }) {
  const [cursorActive, setCursorActive] = useState(false);
  const cursorRef = useRef(null);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;

    gsap.set(el, { xPercent: -50, yPercent: -50, x: -120, y: -120, scale: 0, opacity: 0 });

    const xTo = gsap.quickTo(el, "x", { duration: 0.25, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.25, ease: "power3.out" });

    const onMouseMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;
    gsap.to(el, {
      scale: cursorActive ? 1 : 0,
      opacity: cursorActive ? 1 : 0,
      duration: 0.25,
      ease: "power2.out",
    });
  }, [cursorActive]);

  return (
    <CursorContext.Provider value={{ cursorActive, setCursorActive }}>
      <div
        ref={cursorRef}
        className="fbp-light pointer-events-none fixed left-0 top-0 z-[60] hidden lg:flex h-[100px] w-[100px] items-center justify-center rounded-full bg-white text-2xl text-black shadow-lg"
      >
        View
      </div>
      {children}
    </CursorContext.Provider>
  );
}
