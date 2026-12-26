"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribeDesktop(callback: () => void) {
  const mql = window.matchMedia(DESKTOP_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getServerDesktopSnapshot() {
  return false;
}

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function getWebGLSnapshot() {
  return checkWebGLSupport();
}

function subscribeNoop() {
  return () => {};
}

const SculptureCanvas = dynamic(() => import("./SculptureCanvas"), {
  ssr: false,
});

function FallbackOrb() {
  return (
    <div
      aria-hidden="true"
      className="fixed right-[-80px] top-[18%] z-[5] h-[260px] w-[260px] md:h-[340px] md:w-[340px] rounded-full chrome-orb-fallback opacity-25 pointer-events-none"
    />
  );
}

export default function Sculpture3D() {
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getServerDesktopSnapshot
  );
  const webglSupported = useSyncExternalStore(
    subscribeNoop,
    getWebGLSnapshot,
    () => false
  );
  const reducedMotion = useReducedMotionPref();

  if (!isDesktop || !webglSupported || reducedMotion) {
    return <FallbackOrb />;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[5] pointer-events-none opacity-45"
    >
      <SculptureCanvas fallback={<FallbackOrb />} />
    </div>
  );
}
