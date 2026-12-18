"use client";

import { useRef, useState } from "react";
import MuxPlayer from "@mux/mux-player-react";
import { otherVideos, otherServices } from "../data/otherWork";
import type { OtherVideo } from "../data/otherWork";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

const poster = (id: string, w = 1280) =>
  `https://image.mux.com/${id}/thumbnail.jpg?time=2&width=${w}`;

const pad = (n: number) => String(n).padStart(2, "0");

const arrowCls =
  "glass grid h-11 w-11 place-items-center rounded-full transition-all hover:-translate-y-0.5 hover:text-[var(--b)] disabled:pointer-events-none disabled:opacity-30";

type RowProps = {
  items: OtherVideo[];
  vertical: boolean;
  playingId: string | null;
  setPlayingId: (id: string | null) => void;
};

/* One swipe carousel: used for landscape films (row 1) and vertical reels (row 2). */
function CarouselRow({ items, vertical, playingId, setPlayingId }: RowProps) {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  if (items.length === 0) return null;

  const label = vertical ? "Reel" : "Film";
  const aspect = vertical ? "9/16" : "16/9";
  const multiple = items.length > 1;

  const padLeft = () => {
    const el = trackRef.current;
    return el ? parseFloat(getComputedStyle(el).paddingLeft) || 0 : 0;
  };

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const pl = padLeft();
    let best = 0;
    let bestDist = Infinity;
    cardRefs.current.forEach((c, i) => {
      if (!c || i >= items.length) return;
      const d = Math.abs(c.offsetLeft - pl - el.scrollLeft);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    if (best !== active) {
      setActive(best);
      const playingHere = items.findIndex((v) => v.playbackId === playingId);
      if (playingHere !== -1 && playingHere !== best) setPlayingId(null);
    }
  };

  const goTo = (i: number) => {
    const el = trackRef.current;
    const card = cardRefs.current[i];
    if (!el || !card) return;
    el.scrollTo({ left: card.offsetLeft - padLeft(), behavior: "smooth" });
  };

  const prev = () => goTo(Math.max(0, active - 1));
  const next = () => goTo(Math.min(items.length - 1, active + 1));

  return (
    <div className="mt-14 first:mt-0">
      {/* row header */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <p className="ff-mono c-muted flex items-center gap-2 text-[11px] uppercase tracking-[0.2em]">
          <span style={{ color: "var(--b)" }}>
            {pad(active + 1)} / {pad(items.length)}
          </span>
          <span>· {vertical ? "Vertical reels" : "Widescreen films"}</span>
          {multiple && (
            <>
              <span className="md:hidden">· Swipe</span>
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 animate-pulse fill-none stroke-current md:hidden"
                strokeWidth={2}
              >
                <path d="M5 12h14m0 0l-6-6m6 6l-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </>
          )}
        </p>

        {multiple && (
          <div className="hidden gap-2 md:flex">
            <button
              type="button"
              onClick={prev}
              disabled={active === 0}
              aria-label={`Previous ${label.toLowerCase()}`}
              className={arrowCls}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth={2}>
                <path d="M19 12H5m0 0l6-6m-6 6l6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={next}
              disabled={active === items.length - 1}
              aria-label={`Next ${label.toLowerCase()}`}
              className={arrowCls}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth={2}>
                <path d="M5 12h14m0 0l-6-6m6 6l-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* track */}
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="relative mt-6 flex snap-x snap-mandatory items-start gap-5 overflow-x-auto scroll-smooth px-6 pb-4 lg:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((v, i) => {
          const isPlaying = playingId === v.playbackId;
          const isActive = active === i;

          return (
            <div
              key={`${v.playbackId}-${i}`}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className={`shrink-0 snap-start transition-opacity duration-500 ${
                vertical
                  ? "w-[72%] sm:w-[46%] lg:w-[26%]"
                  : "w-[86%] sm:w-[72%] lg:w-[60%]"
              } ${isActive || !multiple ? "opacity-100" : "opacity-60"}`}
            >
              <div className="glass overflow-hidden rounded-3xl p-3">
                <div
                  className="relative w-full overflow-hidden rounded-2xl bg-black"
                  style={{ aspectRatio: aspect }}
                >
                  {isPlaying ? (
                    <MuxPlayer
                      key={v.playbackId}
                      playbackId={v.playbackId}
                      streamType="on-demand"
                      autoPlay
                      accentColor="#8b5cf6"
                      metadata={{ video_title: `${v.client} - ${v.title}` }}
                      className="h-full w-full"
                      style={{ aspectRatio: aspect }}
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlayingId(v.playbackId)}
                      aria-label={`Play ${v.title}`}
                      className="group absolute inset-0 h-full w-full text-left"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={poster(v.playbackId, vertical ? 720 : 1280)}
                        alt={`${v.client} ${v.category.toLowerCase()} ${label.toLowerCase()}`}
                        loading={!vertical && i < 2 ? "eager" : "lazy"}
                        draggable={false}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30" />

                      {/* viewfinder corners */}
                      <span className="absolute left-4 top-4 h-5 w-5 border-l-2 border-t-2 border-white/60" />
                      <span className="absolute right-4 top-4 h-5 w-5 border-r-2 border-t-2 border-white/60" />
                      <span className="absolute bottom-4 left-4 h-5 w-5 border-b-2 border-l-2 border-white/60" />
                      <span className="absolute bottom-4 right-4 h-5 w-5 border-b-2 border-r-2 border-white/60" />

                      <span
                        className={`ff-mono absolute top-7 flex items-center gap-2 uppercase tracking-[0.2em] text-white/85 ${
                          vertical ? "left-6 text-[9.5px]" : "left-8 text-[10.5px]"
                        }`}
                      >
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
                        {label} {pad(i + 1)}
                      </span>
                      <span
                        className={`ff-mono absolute top-7 uppercase tracking-[0.2em] text-white/70 ${
                          vertical ? "right-6 text-[9.5px]" : "right-8 text-[10.5px]"
                        }`}
                      >
                        {v.year ?? ""}
                      </span>

                      <span
                        className={`absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-white/10 backdrop-blur-md transition-transform duration-300 group-hover:scale-110 ${
                          vertical ? "h-16 w-16" : "h-20 w-20"
                        }`}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className={`ml-1 fill-white ${vertical ? "h-6 w-6" : "h-8 w-8"}`}
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>

                      <span
                        className={`absolute bottom-6 text-white ${
                          vertical ? "left-6 right-6" : "left-8 right-8"
                        }`}
                      >
                        <span className="ff-mono block text-[10.5px] uppercase tracking-[0.2em] text-white/70">
                          {v.category}
                        </span>
                        <span
                          className={`ff-head mt-1 block font-bold ${
                            vertical ? "text-xl" : "text-2xl sm:text-3xl"
                          }`}
                        >
                          {v.client}
                        </span>
                      </span>
                    </button>
                  )}
                </div>

                {/* info */}
                <div className="px-3 pb-2 pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="ff-mono c-muted text-[10.5px] uppercase tracking-wider">
                      {v.category}
                    </span>
                    {v.year && <span className="ff-mono c-muted text-[11px]">{v.year}</span>}
                  </div>
                  <h3 className="ff-head mt-1 text-lg font-semibold">{v.title}</h3>
                  <p className="c-muted mt-1 text-sm">{v.client}</p>
                  {v.brief && (
                    <p className="c-muted mt-2 text-[13.5px] leading-relaxed">{v.brief}</p>
                  )}
                  {v.tags && (
                    <div className="flex flex-wrap gap-2 pt-4">
                      {v.tags.map((t) => (
                        <span
                          key={t}
                          className="ff-mono c-muted rounded-full border px-2.5 py-0.5 text-[11px]"
                          style={{ borderColor: "var(--border)" }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* dots */}
      {multiple && (
        <div className="mt-4 flex justify-center gap-2">
          {items.map((v, i) => (
            <button
              key={`${v.playbackId}-dot-${i}`}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to ${label.toLowerCase()} ${i + 1}`}
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: active === i ? 28 : 8,
                background: active === i ? "var(--b)" : "var(--border)",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function OtherWork() {
  const videos = otherVideos.filter((v) => !v.playbackId.startsWith("REPLACE"));
  const [filter, setFilter] = useState<string>("All");
  // only one video plays at a time across both rows
  const [playingId, setPlayingId] = useState<string | null>(null);

  // nothing to show yet, so the whole section stays hidden
  if (videos.length === 0) return null;

  const filters = ["All", ...Array.from(new Set(videos.map((v) => v.category)))];
  const shown = videos.filter((v) => filter === "All" || v.category === filter);
  const horizontal = shown.filter((v) => v.ratio !== "9/16");
  const vertical = shown.filter((v) => v.ratio === "9/16");

  const changeFilter = (f: string) => {
    setFilter(f);
    setPlayingId(null);
  };

  return (
    <section id="other-work" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionTitle
              eyebrow="Brand & product films"
              title="Products and brands, shown at their best"
            />
            <p className="c-muted mt-4 max-w-2xl text-[16.5px] leading-relaxed">
              Furniture showcases, brand promotions and fashion campaigns, shot to highlight
              craft, texture and identity, then cut for the website, the ad and the feed.
            </p>
          </div>
          <div className="ff-mono c-muted text-[11px] uppercase tracking-[0.2em]">
            {pad(videos.length)} projects
          </div>
        </div>

        {/* category filter */}
        {filters.length > 2 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => changeFilter(f)}
                className={`ff-mono rounded-full px-4 py-2 text-xs transition-all ${
                  filter === f ? "btn-grad" : "btn-ghost c-muted"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* services marquee */}
      <div className="marquee-wrap mt-12 overflow-hidden">
        <div className="marquee-track flex w-max gap-3">
          {[...otherServices, ...otherServices].map((item, i) => (
            <span
              key={i}
              className="glass ff-mono whitespace-nowrap rounded-full px-5 py-2.5 text-[13px]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ---------- Row 1: widescreen films / Row 2: vertical reels ---------- */}
      <Reveal>
        <div className="mt-14">
          {/* key={filter} resets each row's position when the filter changes */}
          <CarouselRow
            key={`h-${filter}`}
            items={horizontal}
            vertical={false}
            playingId={playingId}
            setPlayingId={setPlayingId}
          />
          <CarouselRow
            key={`v-${filter}`}
            items={vertical}
            vertical
            playingId={playingId}
            setPlayingId={setPlayingId}
          />
        </div>
      </Reveal>
    </section>
  );
}