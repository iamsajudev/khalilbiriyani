"use client";

import { useEffect } from "react";

type OriginalScript = {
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
      for (const scriptInfo of scripts) {
        if (cancelled) return;
        await loadScript(scriptInfo);
      }
    };

    void loadScripts().catch((error: unknown) => {
      if (!cancelled) console.error("Original homepage scripts failed to load", error);
    });

    return () => {
      cancelled = true;
    };
  }, [scripts]);

  return null;
}
