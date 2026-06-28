"use client";

import { useEffect, useRef } from "react";
import Typed from "typed.js";

export default function TypedText() {
  const el = useRef(null);
  const typed = useRef(null);

  useEffect(() => {
    typed.current = new Typed(el.current, {
      strings: ["Designer.", "Developer.", "Creator."],
      typeSpeed: 60,
      backSpeed: 40,
      backDelay: 1500,
      loop: true,
    });

    return () => {
      typed.current.destroy();
    };
  }, []);

  return (
    <>
      <p ref={el} className="text-blue-500 inline-block" />
    </>
  );
}