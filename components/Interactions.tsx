"use client";
import { useEffect } from "react";
// @ts-ignore: plain JS module
import { initKitchen } from "../src/interactions";

// Wires up all the animations and clicks once the page is on screen.
export default function Interactions() {
  useEffect(() => {
    const w = window as any;
    if (w.__kitchenReady) return; // avoid double init in dev strict mode
    w.__kitchenReady = true;
    initKitchen();
  }, []);
  return null;
}
