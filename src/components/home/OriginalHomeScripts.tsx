"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __homeWow?: {
      sync: () => void;
      stop: () => void;
    };
    __homeInitAnimations?: () => void;
    __homeCleanupAnimations?: () => void;
    ScrollTrigger?: {
      refresh: () => void;
    };
  }
}

export type OriginalScript = {
  src?: string;
  type?: string;
  content?: string;
};

const scriptLoads = new Map<string, Promise<void>>();

function loadScript(scriptInfo: OriginalScript) {
  const key = scriptInfo.src
    ? `${scriptInfo.type ?? "classic"}:${scriptInfo.src}`
    : `${scriptInfo.type ?? "classic"}:${scriptInfo.content ?? ""}`;
  const existingLoad = scriptLoads.get(key);
  if (existingLoad) return existingLoad;

  const load = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    if (scriptInfo.type) script.type = scriptInfo.type;

    if (scriptInfo.src) {
      script.src = scriptInfo.src;
      script.async = false;
      script.addEventListener("load", () => resolve(), { once: true });
      script.addEventListener(
        "error",
        () => reject(new Error(`Unable to load ${scriptInfo.src}`)),
        { once: true },
      );
    } else {
      script.textContent = scriptInfo.content ?? "";
      if (script.type === "module") {
        script.addEventListener("load", () => resolve(), { once: true });
      }
    }

    document.body.appendChild(script);
    if (!scriptInfo.src && script.type !== "module") resolve();
  });

  scriptLoads.set(key, load);
  void load.catch(() => {
    if (scriptLoads.get(key) === load) scriptLoads.delete(key);
  });

  return load;
}

export default function OriginalHomeScripts({
  scripts,
}: {
  scripts: OriginalScript[];
}) {
  useEffect(() => {
    let cancelled = false;

    const loadScripts = async () => {
      const mainScriptIndex = scripts.findIndex(
        (scriptInfo) => scriptInfo.src === "/assets/js/main.js",
      );
      const dependencies =
        mainScriptIndex === -1
          ? scripts
          : scripts.filter((_, index) => index !== mainScriptIndex);

      await Promise.all(dependencies.map(loadScript));
      if (cancelled) return;

      if (mainScriptIndex !== -1) {
        await loadScript(scripts[mainScriptIndex]);
      }
      if (cancelled) return;

      window.__homeInitAnimations?.();
      window.requestAnimationFrame(() => {
        if (!cancelled) window.ScrollTrigger?.refresh();
      });
    };

    void loadScripts().catch((error: unknown) => {
      if (!cancelled) console.error("Original homepage scripts failed to load", error);
    });

    return () => {
      cancelled = true;
      window.__homeCleanupAnimations?.();
    };
  }, [scripts]);

  return null;
}
