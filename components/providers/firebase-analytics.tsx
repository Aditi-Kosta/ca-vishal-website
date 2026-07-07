"use client";

import { useEffect } from "react";

export function FirebaseAnalytics() {
  useEffect(() => {
    (async () => {
      const { getAnalytics, isSupported } = await import("firebase/analytics");
      if (await isSupported()) {
        const { getFirebaseApp } = await import("@/lib/firebase");
        getAnalytics(getFirebaseApp());
      }
    })().catch(() => {
      // Analytics is best-effort; never break the page over it.
    });
  }, []);

  return null;
}
