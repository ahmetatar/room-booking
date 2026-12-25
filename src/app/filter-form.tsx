"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A plain GET form: the browser puts the fields in the address, with or without the page's JavaScript.
 * On going back or forward the fields must follow the address, but browsers bring back what was typed:
 * `autoComplete="off"` stops that for a page that is loaded again, the reset for one kept in memory.
 */
export function FilterForm({ className, children }: { className: string; children: ReactNode }) {
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) form.current?.reset();
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  return (
    <form ref={form} action="/" method="get" autoComplete="off" className={className}>
      {children}
    </form>
  );
}
