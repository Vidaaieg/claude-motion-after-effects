import React from "react";
import { interpolate } from "remotion";
import { C, F } from "./ui";

/* word-by-word caption, RTL. [word] = boxed in the accent colour; Latin words get the heading font. */
export const Caption: React.FC<{ text: string; f: number; dur: number }> = ({ text, f, dur }) => {
  const words = text.match(/\[[^\]]+\][^\s]*|[^\s]+/g) ?? [];
  const shown = Math.ceil(interpolate(f, [0, dur * 0.8], [1, words.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: 1560, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px 16px", direction: "rtl", fontFamily: F.ar, fontWeight: 700, fontSize: 62, lineHeight: 1.35, color: C.white, textShadow: "0 4px 18px rgba(0,0,0,0.7)" }}>
      {words.map((w, i) => {
        const boxed = w.includes("[");
        const clean = w.replace(/[[\]]/g, "");
        const latin = /[A-Za-z]/.test(clean) && !/[؀-ۿ]/.test(clean);
        return (
          <span key={i} style={{ opacity: i < shown ? 1 : 0.28, padding: boxed ? "0 14px" : 0, borderRadius: 12, background: boxed && i < shown ? C.signal : "transparent", direction: latin ? "ltr" : "rtl", fontFamily: latin ? F.head : F.ar }}>
            {clean}
          </span>
        );
      })}
    </div>
  );
};
