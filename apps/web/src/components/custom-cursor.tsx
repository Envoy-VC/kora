"use client";

import { useEffect, useRef } from "react";

export const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const cursorPos = useRef({ x: 0, y: 0 });

  const svgCursor = encodeURIComponent(`
    <svg viewBox="0 0 27 29" xmlns="http://www.w3.org/2000/svg">
      <title>Cursor</title>
      <path
        d="M 23.825 8.431 L 5.695 3.574 C 3.514 2.989 1.519 4.985 2.103 7.165 L 6.961 25.295 C 7.545 27.476 10.271 28.206 11.867 26.61 C 13.464 25.013 12.932 21.039 16.25 17.721 C 19.568 14.403 23.543 14.934 25.139 13.338 C 26.736 11.742 26.005 9.016 23.825 8.431 Z"
        fill="rgb(3,89,77)"
        stroke="rgb(3,89,77)"
        stroke-linejoin="round"
        stroke-width="2"
      ></path>
      <path
        d="M 22.825 5.961 L 4.695 1.103 C 2.514 0.519 0.519 2.514 1.103 4.695 L 5.961 22.825 C 6.545 25.005 9.271 25.736 10.867 24.139 C 12.464 22.543 11.932 18.568 15.25 15.25 C 18.568 11.932 22.543 12.464 24.139 10.867 C 25.736 9.271 25.005 6.545 22.825 5.961 Z"
        fill="rgb(130, 237, 166)"
        stroke="rgb(3,89,77)"
        stroke-linejoin="round"
      ></path>
    </svg>
  `);

  // Animate cursor position
  const animate = () => {
    cursorPos.current.x += (mousePos.current.x - cursorPos.current.x) * 0.2;
    cursorPos.current.y += (mousePos.current.y - cursorPos.current.y) * 0.2;

    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${cursorPos.current.x}px, ${cursorPos.current.y}px, 0)`;
    }

    requestRef.current = requestAnimationFrame(animate);
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: safe
  useEffect(() => {
    const move = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
    };

    document.addEventListener("mousemove", move);
    requestRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", move);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  return (
    <div
      className={`pointer-events-none fixed top-0 left-0 z-[9999] hidden size-8 md:block`}
      ref={cursorRef}
      style={{
        backgroundImage: `url("data:image/svg+xml,${svgCursor}")`,
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "contain",
        height: "32px",
        transform: "translate3d(0, 0, 0)",
        width: "32px",
      }}
    />
  );
};
