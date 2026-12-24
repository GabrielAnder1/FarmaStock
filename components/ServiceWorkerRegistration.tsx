"use client";

/**
 * ============================================================
 * SERVICE WORKER REGISTRATION - FarmaStock
 * ============================================================
 * Registra /sw.js solo en producción (en dev Turbopack no
 * sirve bien el SW y complica el hot-reload).
 */
import { useEffect } from "react";

export default function ServiceWorkerRegistration() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;

    navigator.serviceWorker
      .register("/sw.js")
      .then((reg) => console.log("[PWA] SW registrado:", reg.scope))
      .catch((err) => console.warn("[PWA] Registro SW falló:", err));
  }, []);

  return null;
}