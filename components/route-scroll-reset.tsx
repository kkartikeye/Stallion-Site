"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Start each newly visited page at the top. Back/forward navigations are left
 * alone so the browser can restore the previous scroll position.
 */
export function RouteScrollReset() {
  const pathname = usePathname();
  const isHistoryNavigation = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      isHistoryNavigation.current = true;
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (isHistoryNavigation.current) {
      isHistoryNavigation.current = false;
      return;
    }

    if (window.location.hash) {
      return;
    }

    // Explicitly instant so a new page never animates up from the old position.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
