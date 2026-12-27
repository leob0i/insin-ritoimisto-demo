"use client";
import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { ui } from "@/content/ui";
import type { Lang } from "@/lib/i18n";

/** Kahvan leveys pikseleinä, sama kuin .compare-range-tyylissä */
const GRIP = 56;

type Img = { src: string; width: number; height: number };
type Props = {
  lang: Lang; alt: string; sizes: string;
  /** Kuvaparin perusnimi: <name>-d.webp ja <name>-f.webp */
  desktop: Img; mobile?: Img;
  /** Kohta (0–100), johon viiva pysähtyy alun liikkeen jälkeen */
  rest: number;
  children?: React.ReactNode;
};

function Layer({ kind, desktop, mobile, alt, sizes }: Pick<Props, "desktop" | "mobile" | "alt" | "sizes"> & { kind: "d" | "f" }) {
  const make = (i: Img) => getImageProps({ src: `${i.src}-${kind}.webp`, width: i.width, height: i.height, alt, sizes, quality: 85, loading: "eager", fetchPriority: kind === "d" ? "high" : "auto" }).props;
  const { srcSet, ...rest } = make(desktop);
  const small = mobile && make(mobile);
  return (
    <picture>
      {small && <source media="(max-width: 767px)" srcSet={small.srcSet} sizes="100vw" width={small.width} height={small.height} />}
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...rest} srcSet={srcSet} draggable={false} />
    </picture>
  );
}

export function Compare({ lang, alt, sizes, desktop, mobile, rest, children }: Props) {
  const [x, setX] = useState(0);
  const touched = useRef(false);
  const dragging = useRef(false);
  const stage = useRef<HTMLDivElement>(null);
  const raf = useRef(0);

  const glide = (from: number, to: number, ms: number) => {
    cancelAnimationFrame(raf.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setX(to);
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - t0) / ms));
      setX(from + (to - from) * (1 - (1 - k) ** 3));
      if (k < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };

  // Viiva pyyhkäisee kerran mallin yli, kun molemmat kuvat ovat latautuneet.
  useEffect(() => {
    let alive = true;
    const imgs = [...(stage.current?.querySelectorAll("img") ?? [])];
    Promise.all(imgs.map((i) => i.decode().catch(() => {}))).then(() => { if (alive && !touched.current) glide(0, rest, 1800); });
    return () => { alive = false; cancelAnimationFrame(raf.current); };
  }, [rest]);

  const set = (v: number) => { touched.current = true; cancelAnimationFrame(raf.current); setX(Math.min(100, Math.max(0, v))); };
  const fromPointer = (e: React.PointerEvent) => {
    const r = stage.current!.getBoundingClientRect();
    set(((e.clientX - r.left - GRIP / 2) / (r.width - GRIP)) * 100);
  };
  const jump = (to: number) => { touched.current = true; glide(x, to, 900); };

  const at = x <= 0 ? "0%" : x >= 100 ? "100%" : `calc(${GRIP / 2}px + (100% - ${GRIP}px) * ${x / 100})`;

  return (
    <div className="compare" style={{ "--at": at } as React.CSSProperties}>
      <div className="compare-bar">
        <input type="range" min={0} max={100} step={1} value={Math.round(x)} onChange={(e) => set(Number(e.target.value))}
          aria-label={ui.slider[lang]} aria-valuetext={`${ui.frame[lang]} ${Math.round(x)} %`} className="compare-range" />
        <div className="compare-labels">
          <button type="button" onClick={() => jump(100)} style={{ visibility: x < 12 ? "hidden" : undefined }}>{ui.frame[lang]}</button>
          <button type="button" onClick={() => jump(0)} style={{ visibility: x > 88 ? "hidden" : undefined }}>{ui.finished[lang]}</button>
        </div>
      </div>
      <div className="compare-line" />
      <div ref={stage} className="compare-stage"
        onPointerDown={(e) => { if ((e.target as Element).closest("a")) return; dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); if (e.pointerType === "mouse") fromPointer(e); }}
        onPointerMove={(e) => dragging.current && fromPointer(e)}
        onPointerUp={() => (dragging.current = false)} onPointerCancel={() => (dragging.current = false)}>
        <div className="compare-done"><Layer kind="d" desktop={desktop} mobile={mobile} alt={alt} sizes={sizes} /></div>
        <div className="compare-frame"><Layer kind="f" desktop={desktop} mobile={mobile} alt="" sizes={sizes} /></div>
        {children}
      </div>
    </div>
  );
}
