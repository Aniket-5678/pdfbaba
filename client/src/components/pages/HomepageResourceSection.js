import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpenCheck, ChevronLeft, ChevronRight, CircleHelp, Route } from "lucide-react";

const config = {
  quiz: {
    badge: "TEST YOUR KNOWLEDGE", title: "Explore Practice Quizzes",
    description: "Challenge yourself with interactive quizzes and test your understanding across different programming and technology topics.",
    endpoint: "/api/v1/quizzes/all", icon: CircleHelp, accent: "orange",
    action: "Start Quiz", route: (item) => `/play/${item._id}`,
  },
  roadmap: {
    badge: "PLAN YOUR LEARNING", title: "Explore Roadmaps",
    description: "Discover structured preparation roadmaps, follow clear learning paths, and move towards your academic and career goals.",
    endpoint: "/api/v1/roadmaps", icon: Route, accent: "violet",
    action: "Explore Roadmap", route: (item) => `/roadmap/${item._id}`,
  },
};

function timestamp(item) {
  const value = item.publishedAt || item.createdAt || (item._id && /^[a-f\d]{24}$/i.test(item._id) ? parseInt(item._id.slice(0, 8), 16) * 1000 : 0);
  const date = typeof value === "number" ? value : Date.parse(value);
  return Number.isFinite(date) ? date : 0;
}

export default function HomepageResourceSection({ kind }) {
  const settings = config[kind];
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const slider = useRef(null);
  useEffect(() => {
    const controller = new AbortController();
    axios.get(settings.endpoint, { signal: controller.signal }).then(({ data }) => {
      const list = Array.isArray(data) ? data : [];
      const usable = list.filter((item) => item && item._id && (kind === "quiz" ? item.title && item.category && Array.isArray(item.questions) : (item.category || item.slug) && Array.isArray(item.nodes)));
      usable.sort((a, b) => timestamp(b) - timestamp(a));
      setItems(usable.slice(0, 6));
    }).catch(() => { if (!controller.signal.aborted) setError(true); }).finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [kind, settings.endpoint]);

  const Icon = settings.icon;
  const cards = loading ? Array.from({ length: 4 }, (_, i) => ({ _id: `skeleton-${i}` })) : items;
  return <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50/50 to-white px-4 py-9 sm:px-8 sm:py-11 lg:px-10 lg:py-12" aria-labelledby={`home-${kind}-heading`}>
    <div className="mx-auto max-w-[1360px]">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4 sm:mb-7">
        <div className="max-w-3xl"><span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[.15em] sm:text-[10px] ${kind === "quiz" ? "border-orange-100 bg-orange-50 text-orange-700" : "border-violet-100 bg-violet-50 text-violet-700"}`}><Icon size={14}/>{settings.badge}</span>
          <h2 id={`home-${kind}-heading`} className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-slate-950 sm:mt-4 sm:text-3xl lg:text-4xl">
            {kind === "quiz" ? <>Explore Practice <span className="bg-gradient-to-r from-orange-600 via-orange-500 to-rose-500 bg-clip-text text-transparent">Quizzes</span></> : <>Explore <span className="bg-gradient-to-r from-violet-700 via-violet-600 to-indigo-500 bg-clip-text text-transparent">Roadmaps</span></>}
          </h2>
          <p className="mt-2 max-w-2xl text-xs leading-5 text-slate-600 sm:mt-3 sm:text-sm sm:leading-6">{settings.description}</p></div>
        {!loading && items.length > 1 && <div className="hidden items-center gap-2 sm:flex"><button type="button" aria-label={`Scroll ${kind} left`} onClick={() => slider.current?.scrollBy({ left: -slider.current.clientWidth, behavior: "smooth" })} className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-violet-200 hover:text-violet-700"><ChevronLeft size={18}/></button><button type="button" aria-label={`Scroll ${kind} right`} onClick={() => slider.current?.scrollBy({ left: slider.current.clientWidth, behavior: "smooth" })} className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-violet-200 hover:text-violet-700"><ChevronRight size={18}/></button></div>}
      </div>
      {error && <p role="alert" className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">{settings.title} could not be loaded right now.</p>}
      {(loading || items.length > 0) && <div ref={slider} className="flex min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4">
        {cards.map((item) => loading ? <div key={item._id} role="status" aria-label="Loading card" className="flex min-h-[205px] w-[82%] shrink-0 snap-start flex-col rounded-2xl border border-slate-200 bg-white p-4 sm:min-h-[220px] sm:w-[calc((100%-1rem)/2)] sm:p-5 lg:w-[calc((100%-2rem)/3)]"><div className={`h-10 w-10 animate-pulse rounded-xl ${kind === "quiz" ? "bg-orange-50" : "bg-violet-50"}`}/><div className="mt-5 h-4 w-4/5 animate-pulse rounded bg-slate-100"/><div className="mt-3 h-3 w-2/3 animate-pulse rounded bg-slate-100"/><div className="mt-auto h-9 w-28 animate-pulse rounded-lg bg-slate-100"/></div> : <article key={item._id} className="group flex min-h-[205px] w-[82%] min-w-0 shrink-0 snap-start flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_12px_34px_-28px_rgba(30,41,59,.5)] transition duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:min-h-[220px] sm:w-[calc((100%-1rem)/2)] sm:p-5 lg:w-[calc((100%-2rem)/3)]">
          <div className="flex items-center justify-between gap-2"><span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${kind === "quiz" ? "bg-orange-50 text-orange-600" : "bg-violet-50 text-violet-600"}`}><Icon size={18}/></span><span className="max-w-[60%] truncate rounded-full bg-slate-50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-slate-500">{kind === "quiz" ? item.category : item.level || "Learning path"}</span></div>
          <h3 className="mt-4 line-clamp-2 break-words text-sm font-extrabold leading-snug text-slate-950 sm:text-base">{kind === "quiz" ? item.title : item.category || item.slug?.replace(/-/g, " ")}</h3>
          {(item.description || kind === "quiz") && <p className="mt-2 line-clamp-2 text-[11px] leading-4 text-slate-600 sm:text-xs sm:leading-5">{item.description || `Practice ${item.category} with this interactive quiz.`}</p>}
          <div className="mt-auto flex items-end justify-between gap-2 border-t border-slate-100 pt-3"><span className="truncate text-[10px] font-medium text-slate-500">{kind === "quiz" ? `${item.questions.length} ${item.questions.length === 1 ? "question" : "questions"}${item.difficulty ? ` · ${item.difficulty}` : ""}` : `${item.nodes?.length || 0} ${item.nodes?.length === 1 ? "step" : "steps"}`}</span><Link to={settings.route(item)} className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-[10px] font-bold text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:text-xs ${kind === "quiz" ? "bg-orange-600 hover:bg-orange-700 focus-visible:ring-orange-400" : "bg-violet-600 hover:bg-violet-700 focus-visible:ring-violet-400"}`}>{settings.action}<ArrowRight size={13} className="transition group-hover:translate-x-0.5"/></Link></div>
        </article>)}
      </div>}
      {!loading && !error && items.length === 0 && <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-8 text-center"><BookOpenCheck className="mx-auto text-slate-400" size={22}/><p className="mt-2 text-sm font-semibold text-slate-700">New resources are on the way</p><p className="mt-1 text-xs text-slate-500">Explore all available {kind === "quiz" ? "quizzes" : "roadmaps"}.</p></div>}
      <div className="mt-4 flex justify-center"><Link to={kind === "quiz" ? "/practice-quiz" : "/roadmap"} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-bold text-slate-700 shadow-sm transition hover:border-violet-200 hover:text-violet-700">View all {kind === "quiz" ? "quizzes" : "roadmaps"}<ArrowRight size={14}/></Link></div>
    </div>
  </section>;
}
