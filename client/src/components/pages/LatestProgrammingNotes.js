import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpenText,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Tag,
} from "lucide-react";

function plainText(value = "") {
  return String(value)
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function categoryLabel(value = "") {
  return String(value)
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function publishedDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export default function LatestProgrammingNotes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const sliderRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    axios
      .get("/api/notes", { signal: controller.signal })
      .then(({ data }) => {
        if (controller.signal.aborted) return;
        const newest = (Array.isArray(data.notes) ? data.notes : [])
          .filter((note) => note?.slug && note?.title)
          .slice()
          .sort((a, b) => {
            const dateA = new Date(a.createdAt || a.updatedAt || 0).getTime();
            const dateB = new Date(b.createdAt || b.updatedAt || 0).getTime();
            return (Number.isFinite(dateB) ? dateB : 0) - (Number.isFinite(dateA) ? dateA : 0);
          })
          .slice(0, 6);
        setNotes(newest);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setError("Programming notes could not be loaded right now. Please try again soon.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  const scrollSlider = (direction) => {
    const slider = sliderRef.current;
    if (slider) slider.scrollBy({ left: direction * slider.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-white via-violet-50/25 to-white px-4 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14"
      aria-labelledby="home-latest-notes-heading"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-violet-100/60 blur-3xl" />
      <div className="relative mx-auto max-w-[1360px]">
        <header className="mb-5 flex flex-wrap items-end justify-between gap-4 sm:mb-7">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50/80 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[.15em] text-violet-700 sm:text-[10px]">
              <BookOpenText size={14} /> FRESH LEARNING CONTENT
            </span>
            <h2 id="home-latest-notes-heading" className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-slate-950 sm:mt-4 sm:text-3xl lg:text-4xl">
              <span className="bg-gradient-to-r from-violet-700 to-orange-500 bg-clip-text text-transparent">Latest Programming Notes</span>
            </h2>
            <p className="mt-2 max-w-2xl text-xs leading-5 text-slate-600 sm:mt-3 sm:text-sm sm:leading-6">
              Discover fresh study materials, programming concepts, and practical guides to strengthen your knowledge and keep your development skills growing.
            </p>
          </div>
          {!loading && !error && notes.length > 3 && (
            <div className="hidden items-center gap-2 md:flex">
              <button type="button" aria-label="Scroll notes left" onClick={() => scrollSlider(-1)} className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-violet-200 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500">
                <ChevronLeft size={18} />
              </button>
              <button type="button" aria-label="Scroll notes right" onClick={() => scrollSlider(1)} className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-violet-200 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500">
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </header>

        <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-slate-500 sm:mb-4 sm:text-[11px]">
          <span className="h-1.5 w-1.5 rounded-full bg-orange-500" /> Recently Published
        </div>

        {loading ? (
          <div className="flex min-w-0 gap-3 overflow-hidden pt-1 sm:gap-4" aria-label="Loading latest programming notes" aria-busy="true">
            {[0, 1, 2].map((item) => (
              <div key={item} className="h-[282px] w-[84%] shrink-0 animate-pulse rounded-2xl border border-slate-100 bg-white p-4 sm:h-[270px] sm:w-[48%] sm:rounded-3xl sm:p-5 lg:w-[calc((100%-32px)/3)]">
                <div className="flex justify-between"><div className="h-6 w-24 rounded-full bg-slate-100" /><div className="h-4 w-16 rounded bg-slate-100" /></div>
                <div className="mt-5 h-5 w-4/5 rounded bg-slate-100" />
                <div className="mt-3 h-3 w-full rounded bg-slate-100" />
                <div className="mt-2 h-3 w-5/6 rounded bg-slate-100" />
                <div className="mt-2 h-3 w-2/3 rounded bg-slate-100" />
                <div className="mt-6 flex gap-2"><div className="h-5 w-14 rounded-full bg-slate-100" /><div className="h-5 w-16 rounded-full bg-slate-100" /></div>
                <div className="mt-6 h-9 w-28 rounded-xl bg-slate-100" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div role="alert" className="rounded-2xl border border-rose-100 bg-rose-50/70 px-5 py-6 text-sm text-rose-700">{error}</div>
        ) : notes.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white/80 px-5 py-7 text-sm text-slate-600">New programming notes will appear here when they are available.</div>
        ) : (
          <div ref={sliderRef} role="region" aria-label="Recently published programming notes" className="flex min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-0.5 pb-4 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4">
            {notes.map((note) => {
              const excerpt = plainText(note.excerpt || "");
              const date = publishedDate(note.createdAt || note.updatedAt);
              const tags = Array.isArray(note.tags) ? note.tags.filter(Boolean).slice(0, 2) : [];
              return (
                <Link
                  key={note._id || note.slug}
                  to={"/note/" + encodeURIComponent(note.slug)}
                  aria-label={`Read note: ${note.title}`}
                  className="group flex h-[282px] w-[84%] min-w-0 shrink-0 snap-start flex-col rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_12px_32px_-26px_rgba(35,50,90,.38)] transition duration-200 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 sm:h-[270px] sm:w-[48%] sm:rounded-3xl sm:p-5 lg:w-[calc((100%-32px)/3)]"
                >
                  <div className="flex min-w-0 items-center justify-between gap-2">
                    <span className="inline-flex max-w-[70%] items-center gap-1.5 truncate rounded-full bg-violet-50 px-2.5 py-1 text-[9px] font-bold text-violet-700 sm:text-[10px]">
                      <BookOpenText size={12} className="shrink-0" />
                      <span className="truncate">{categoryLabel(note.category)}</span>
                    </span>
                    {date && <span className="inline-flex shrink-0 items-center gap-1 text-[9px] text-slate-400 sm:text-[10px]"><CalendarDays size={12} />{date}</span>}
                  </div>
                  <h3 className="mt-4 line-clamp-3 min-h-[3.75em] break-words text-base font-extrabold leading-snug tracking-tight text-slate-950 transition-colors group-hover:text-violet-800 sm:mt-5 sm:line-clamp-2 sm:min-h-[2.75em] sm:text-lg">
                    {note.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 min-h-[54px] break-words text-xs leading-[18px] text-slate-600 sm:text-[13px] sm:leading-5">
                    {excerpt}
                  </p>
                  {tags.length > 0 && (
                    <div className="mt-3 flex min-w-0 flex-wrap gap-1.5">
                      {tags.map((tag) => <span key={tag} className="inline-flex max-w-[48%] items-center gap-1 truncate rounded-full border border-slate-100 bg-slate-50 px-2 py-1 text-[9px] font-medium text-slate-500"><Tag size={10} className="shrink-0" />{tag}</span>)}
                    </div>
                  )}
                  <span className="mt-auto inline-flex min-h-9 items-center gap-2 pt-3 text-xs font-bold text-violet-700 sm:text-sm">
                    Read Notes <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        )}

        <div className="mt-3 flex justify-center sm:mt-4">
          <Link to="/notes" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 py-3 text-xs font-bold text-white shadow-md shadow-violet-200/70 transition hover:-translate-y-0.5 hover:bg-violet-800 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 sm:text-sm">
            Explore All Programming Notes <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
