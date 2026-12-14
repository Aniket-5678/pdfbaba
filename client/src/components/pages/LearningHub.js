import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  CirclePlay,
  Search,
  X,
  Youtube,
} from "lucide-react";
import Layout from "../Layout/Layout";

const PAGE_SIZE = 20;

export default function LearningHub() {
  const [tutorials, setTutorials] = useState([]);
  const [language, setLanguage] = useState("All languages");
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!searching) return undefined;
    const timeout = window.setTimeout(() => setSearching(false), 450);
    return () => window.clearTimeout(timeout);
  }, [searching, searchTerm]);

  useEffect(() => {
    const timeout = window.setTimeout(() => setSearchTerm(query), 300);
    return () => window.clearTimeout(timeout);
  }, [query]);

  useEffect(() => {
    let active = true;
    axios
      .get("/api/v1/learning-tutorials")
      .then(({ data }) => {
        if (active) setTutorials(data);
      })
      .catch(() => {
        if (active) setError("Tutorial guides could not be loaded. Please try again in a moment.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const languages = useMemo(
    () => ["All languages", ...new Set(tutorials.map((item) => item.language))],
    [tutorials],
  );
  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return tutorials.filter((item) => {
      const matchesLanguage = language === "All languages" || item.language === language;
      const searchable = `${item.language} ${item.title} ${item.description} ${item.channelName}`.toLowerCase();
      return matchesLanguage && (!term || searchable.includes(term));
    });
  }, [tutorials, language, searchTerm]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const firstVisiblePage = Math.max(1, Math.min(currentPage - 2, pageCount - 4));
  const visiblePageNumbers = Array.from(
    { length: Math.min(pageCount, 5) },
    (_, index) => firstVisiblePage + index,
  );
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const rangeStart = filtered.length ? (currentPage - 1) * PAGE_SIZE + 1 : 0;
  const rangeEnd = Math.min(currentPage * PAGE_SIZE, filtered.length);

  function updateFilter(setter, value) {
    setter(value);
    setPage(1);
  }

  function submitSearch(event) {
    event.preventDefault();
    setSearchTerm(query);
    setPage(1);
    setSearching(true);
  }

  return (
    <Layout>
      <div className="min-h-[75vh] bg-[#f8f9fc]">
        <section className="relative isolate overflow-hidden border-b border-violet-100 bg-white">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-40 -z-10 h-[32rem] w-[32rem] rounded-full bg-violet-100/70 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -left-36 top-20 -z-10 h-72 w-72 rounded-full bg-orange-100/60 blur-3xl" />
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-center lg:gap-12 lg:py-16">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50/80 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[.16em] text-violet-700 sm:text-xs"><BookOpen size={15} /> Your free programming learning hub</span>
              <h1 className="mt-5 max-w-3xl text-[2.15rem] font-extrabold leading-[1.08] tracking-[-.045em] text-slate-950 sm:text-5xl lg:text-[3.65rem]">Free YouTube Programming <span className="text-violet-600">Learning Resources</span></h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">Codebricket Learning Hub helps students and aspiring developers discover educational YouTube channels for programming languages, web development technologies and other technical subjects. Explore resources by technology and interest, then choose tutorials that fit your current skill level. A clear sequence of lessons and regular hands-on practice can make unfamiliar programming ideas easier to understand.</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-semibold text-slate-600 sm:text-sm"><span className="inline-flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Browse by language</span><span className="inline-flex items-center gap-2"><Check size={15} className="text-emerald-600" /> Curated channels</span><span className="inline-flex items-center gap-2"><CirclePlay size={15} className="text-red-600" /> Go straight to YouTube</span></div>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-[0_20px_60px_-35px_rgba(57,37,100,.3)] backdrop-blur-sm sm:flex sm:items-center sm:gap-4 sm:p-5 lg:block lg:rounded-3xl lg:p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600"><Youtube size={23} /></div>
              <div className="mt-3 sm:mt-0 lg:mt-5"><p className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">{tutorials.length}</p>
              <p className="mt-0.5 text-sm font-semibold text-slate-700">curated learning guides</p></div>
              <p className="mt-3 border-t border-slate-100 pt-3 text-xs leading-5 text-slate-500 sm:ml-auto sm:mt-0 sm:border-0 sm:pt-0 lg:mt-4 lg:border-t lg:pt-4">Pick a language below and find a clear place to start.</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-9 sm:px-10 sm:py-12">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-violet-700">Explore the collection</p><h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">Programming tutorials</h2><p className="mt-2 text-sm text-slate-500">Find a language, topic, or channel to begin.</p></div>
            <p aria-live="polite" className="text-xs font-medium text-slate-500">{filtered.length} {filtered.length === 1 ? "guide" : "guides"} {query || language !== "All languages" ? "found" : "to explore"}</p>
          </div>

          {!loading && !error && languages.length > 1 && <div className="mb-4 flex min-w-0 gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]" aria-label="Quick language filters">
            {languages.slice(0, 7).map((item) => <button key={item} type="button" onClick={() => updateFilter(setLanguage, item)} aria-pressed={language === item} className={"shrink-0 rounded-full border px-3.5 py-2 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 " + (language === item ? "border-violet-600 bg-violet-600 text-white shadow-sm shadow-violet-200" : "border-slate-200 bg-white text-slate-600 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700")}>{item === "All languages" ? "All languages" : item}</button>)}
            {languages.length > 7 && <span className="flex shrink-0 items-center px-2 text-[11px] font-medium text-slate-400">More languages in filters</span>}
          </div>}

          <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:grid-cols-[minmax(0,1fr)_240px]">
            <form role="search" onSubmit={submitSearch} className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-violet-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-violet-100">
              <Search size={18} aria-hidden="true" className="shrink-0 text-violet-500" />
              <label className="sr-only" htmlFor="learning-hub-search">Search tutorials</label>
              <input id="learning-hub-search" type="search" autoComplete="off" value={query} onChange={(e) => updateFilter(setQuery, e.target.value)} placeholder="Search languages, topics, guides, or channels" className="min-w-0 flex-1 bg-transparent py-3.5 text-sm text-slate-800 outline-none placeholder:text-slate-400" />
              {query && <button type="button" onClick={() => { updateFilter(setQuery, ""); setSearchTerm(""); }} aria-label="Clear search" className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-400 transition hover:bg-violet-50 hover:text-violet-700"><X size={16} /></button>}
              <button type="submit" className="hidden shrink-0 items-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 sm:inline-flex">Search <span aria-hidden="true" className="text-violet-200">↵</span></button>
            </form>
            <label className="relative flex items-center rounded-xl border border-slate-200 bg-white px-4 focus-within:border-violet-400"><span className="mr-3 text-xs font-semibold text-slate-500">Language</span><span className="sr-only">Filter by language</span><select value={language} onChange={(e) => updateFilter(setLanguage, e.target.value)} className="min-w-0 flex-1 appearance-none bg-transparent py-3 text-sm font-bold text-slate-800 outline-none"><option>All languages</option>{languages.slice(1).map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={15} className="pointer-events-none text-slate-400" /></label>
          </div>

          {query.trim() && searchTerm !== query && <p role="status" className="mt-3 text-xs text-slate-500">Searching as you type… Press Enter to search now.</p>}
          {error && <p role="alert" className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">{error}</p>}
          {(loading || searching) && <div role="status" aria-label={searching ? "Searching tutorial guides" : "Loading tutorial guides"} className="mt-6 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">{Array.from({ length: 6 }, (_, index) => <div key={index} className="min-w-0 animate-pulse rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"><div className="flex items-center justify-between"><div className="h-6 w-24 rounded-full bg-violet-50" /><div className="h-9 w-9 rounded-xl bg-red-50" /></div><div className="mt-5 h-5 w-3/4 rounded bg-slate-100" /><div className="mt-4 space-y-2"><div className="h-3 rounded bg-slate-100" /><div className="h-3 rounded bg-slate-100" /><div className="h-3 w-4/5 rounded bg-slate-100" /></div><div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-4"><div className="space-y-2"><div className="h-2.5 w-28 rounded bg-slate-100" /><div className="h-3.5 w-36 rounded bg-slate-100" /></div><div className="h-10 w-28 rounded-xl bg-slate-100" /></div></div>)}</div>}

          {!loading && !searching && !error && pageItems.length > 0 && <>
            <div className="mt-6 grid min-w-0 grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
              {pageItems.map((item) => <article key={item._id} className="group flex min-w-0 w-full flex-col rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_8px_25px_-20px_rgba(15,23,42,.4)] transition duration-200 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_20px_45px_-25px_rgba(76,29,149,.28)] sm:min-h-[270px] sm:p-6">
                <div className="flex items-start justify-between gap-1 sm:gap-3"><span className="rounded-full bg-violet-50 px-2 py-1.5 text-[10px] font-extrabold uppercase tracking-[.12em] text-violet-700 sm:px-3">{item.language}</span><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 transition group-hover:bg-red-600 group-hover:text-white sm:h-9 sm:w-9"><Youtube size={18} /></span></div>
                <h3 className="mt-2 mb-0 line-clamp-2 break-words text-xs font-bold leading-snug tracking-tight text-slate-950 sm:mt-5 sm:mb-[0.5em] sm:line-clamp-none sm:text-lg sm:break-normal">{item.title}</h3>
                <p className="mt-1 mb-0 line-clamp-2 break-words text-[11px] leading-4 text-slate-600 sm:mt-2 sm:mb-[1em] sm:flex-1 sm:line-clamp-none sm:text-sm sm:leading-6 sm:break-normal">{item.description}</p>
                <div className="mt-3 flex flex-col items-stretch gap-2 border-t border-slate-100 pt-3 sm:mt-5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-4"><div className="min-w-0"><p className="mb-0 text-[10px] font-semibold uppercase tracking-wider text-slate-400 sm:mb-[1em]">Recommended channel</p><p className="mt-1 mb-0 truncate text-xs font-bold text-slate-800 sm:mb-[1em] sm:text-sm">{item.channelName}</p></div><a href={item.channelUrl} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${item.channelName} YouTube channel`} className="inline-flex shrink-0 items-center justify-center gap-1 rounded-xl bg-slate-950 px-1.5 py-1.5 text-xs font-bold text-white transition hover:bg-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 sm:gap-1.5 sm:px-3.5 sm:py-2.5">Visit channel <ArrowUpRight size={14} /></a></div>
              </article>)}
            </div>

            {filtered.length > PAGE_SIZE && <div className="mt-8 flex min-w-0 flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <p className="text-xs font-medium text-slate-500">Showing <span className="font-bold text-slate-800">{rangeStart}–{rangeEnd}</span> of <span className="font-bold text-slate-800">{filtered.length}</span> guides</p>
              <nav aria-label="Tutorial pages" className="flex min-w-0 items-center justify-between gap-1 sm:justify-end sm:gap-2">
                <button onClick={() => setPage(currentPage - 1)} disabled={currentPage === 1} className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-slate-200 px-2.5 py-2.5 text-xs font-bold text-slate-700 transition hover:border-violet-200 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-40 sm:gap-1.5 sm:px-3"><ArrowLeft size={14} /> <span className="hidden sm:inline">Previous</span></button>
                <div className="flex min-w-0 items-center justify-center gap-1">{visiblePageNumbers.map((number) => <button key={number} aria-current={number === currentPage ? "page" : undefined} aria-label={`Go to page ${number}`} onClick={() => setPage(number)} className={"h-9 min-w-9 rounded-lg px-2 text-xs font-bold transition " + (number === currentPage ? "bg-violet-600 text-white" : "text-slate-600 hover:bg-violet-50 hover:text-violet-700")}>{number}</button>)}</div>
                <button onClick={() => setPage(currentPage + 1)} disabled={currentPage === pageCount} className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-slate-200 px-2.5 py-2.5 text-xs font-bold text-slate-700 transition hover:border-violet-200 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-40 sm:gap-1.5 sm:px-3"><span className="hidden sm:inline">Next</span><ArrowRight size={14} /></button>
              </nav>
            </div>}
          </>}

          {!loading && !searching && !error && pageItems.length === 0 && <div className="mt-7 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center"><span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-600"><Search size={22} /></span><h3 className="mt-5 text-lg font-bold text-slate-900">No matching guides</h3><p className="mt-2 text-sm text-slate-500">Try another search or choose a different language.</p><button onClick={() => { setQuery(""); setSearchTerm(""); setLanguage("All languages"); setPage(1); }} className="mt-5 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:border-violet-200 hover:text-violet-700">Clear filters</button></div>}
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-12 sm:px-10 sm:pb-16" aria-labelledby="learning-hub-guide">
          <div className="mb-7 max-w-3xl">
            <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-violet-700">A thoughtful way to learn</p>
            <h2 id="learning-hub-guide" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">Make programming tutorials part of a learning plan</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">The channel directory above helps you discover learning resources by technology. Use the guides as a starting point, then check each channel’s playlists and lesson details to decide whether its teaching style and level fit your needs.</p>
          </div>

          <div className="grid min-w-0 gap-5 lg:grid-cols-2">
            <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-extrabold tracking-tight text-slate-950">Why use Learning Hub?</h2>
              <div className="mt-4 grid min-w-0 gap-3 sm:grid-cols-2">
                {[
                  ["Discover channels by technology", "Browse the available guides by language to find educational channels connected to the subject you want to study."],
                  ["Explore development topics", "Look for resources across programming languages and, where available, frontend or backend development. Use the topic and channel details to choose what to explore next."],
                  ["Match a resource to your level", "Some playlists begin with basic ideas, while others assume prior knowledge. Review a channel’s playlist before starting so the pace and prerequisites suit you."],
                  ["Keep learning organized", "Technology-based categories make it easier to return to a subject and focus your search. Save a playlist or keep a simple list of what you have completed."],
                ].map(([title, text]) => <div key={title} className="min-w-0 rounded-xl bg-slate-50 p-4"><h3 className="text-sm font-bold text-slate-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></div>)}
              </div>
            </article>

            <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-extrabold tracking-tight text-slate-950">How to choose a YouTube tutorial channel</h2>
              <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-6 text-slate-600">
                <li><strong className="text-slate-800">Check the explanation.</strong> Preview a lesson and see whether the instructor explains why code works, not only what to type.</li>
                <li><strong className="text-slate-800">Look for a sequence.</strong> A playlist that builds from prerequisites to harder topics can help you see what to study next.</li>
                <li><strong className="text-slate-800">Prefer demonstration with context.</strong> Practical examples help connect an idea to code; theory is useful too when it explains the choices behind that code.</li>
                <li><strong className="text-slate-800">Check versions and project work.</strong> Notice when the material was made and which tool versions it uses. Projects can show how separate concepts fit together.</li>
                <li><strong className="text-slate-800">Compare carefully and finish a path.</strong> If one explanation does not click, try another perspective. Avoid jumping among many courses before completing a useful sequence.</li>
              </ol>
            </article>

            <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-extrabold tracking-tight text-slate-950">How to Start Your Programming Journey</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">This is one suggested path for aspiring web developers, not a required order for every programming learner. Adjust it to your goals and the prerequisites of the tutorials you choose.</p>
              <ol className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                {[
                  ["Programming fundamentals", "Learn values, variables, conditions, loops and functions so you can express a problem as clear instructions."],
                  ["HTML and CSS", "Use HTML to structure a page and CSS to control its layout and visual presentation."],
                  ["JavaScript fundamentals", "Add behavior to pages while practising data, functions, events and asynchronous code."],
                  ["Frontend frameworks", "After core JavaScript, explore a framework such as React to build interfaces from reusable components."],
                  ["Backend with Node.js and Express", "Learn how server-side code handles requests, applies application rules and returns responses."],
                  ["Database fundamentals", "Study how MongoDB or SQL databases store, organize and retrieve application data."],
                  ["REST APIs and authentication", "Understand how applications exchange data and how identity and access are handled securely."],
                  ["Git, GitHub and deployment", "Track code changes, collaborate through repositories and learn how an application is published."],
                  ["Full-stack projects", "Bring the pieces together in small projects, test different cases and improve the result from feedback."],
                ].map(([title, text], index) => <li key={title} className="flex min-w-0 gap-3"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-50 text-xs font-extrabold text-violet-700">{index + 1}</span><p className="min-w-0"><strong className="text-slate-800">{title}.</strong> {text}</p></li>)}
              </ol>
            </article>

            <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-extrabold tracking-tight text-slate-950">Learn effectively from YouTube</h2>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                {[
                  ["Follow one structured playlist at a time.", "A sequence gives related lessons room to build on one another; finish a useful section before searching for another course."],
                  ["Code along, then pause and try alone.", "Typing examples helps you notice details. Recreating them without the video shows which parts you understand and remember."],
                  ["Experiment instead of copying.", "Change an input, remove a step or try a different case. Predict the result first, then use what happens to refine your understanding."],
                  ["Make a small project after a topic.", "A focused project gives the concept a purpose and helps you practise connecting it to other ideas."],
                  ["Keep brief notes and debug first.", "Record key concepts and questions in your own words. When an error appears, read it, inspect the values and isolate the cause before looking up a solution."],
                  ["Revisit difficult lessons when needed.", "Return with a specific question, and use official documentation alongside videos for precise details and current reference information."],
                ].map(([title, text]) => <li key={title} className="min-w-0"><strong className="text-slate-800">{title}</strong> {text}</li>)}
              </ul>
            </article>

            <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-extrabold tracking-tight text-slate-950">Choose tutorials for your current level</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">Levels are a useful guide, but each channel organizes material differently. Check individual playlists for prerequisites and topic coverage rather than assuming every channel teaches every stage.</p>
              <div className="mt-4 grid min-w-0 gap-3">
                {[["Beginner", "Look for syntax, basic programming concepts and simple examples. A good starting lesson defines unfamiliar terms and gives you time to follow along."], ["Intermediate", "Explore material that combines concepts, such as APIs, frameworks, databases and application development. Check that you understand the prerequisites before joining a series midway."], ["Advanced", "Search for deeper work on architecture, optimization, security, deployment, testing and other specialized development topics. Compare the examples with the tools and constraints of your own project."]].map(([level, text]) => <div key={level} className="rounded-xl bg-slate-50 p-4"><h3 className="text-sm font-bold text-violet-700">{level}</h3><p className="mt-1.5 text-sm leading-6 text-slate-600">{text}</p></div>)}
              </div>
            </article>

            <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="text-xl font-extrabold tracking-tight text-slate-950">From random searching to focused learning</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">Searching for every question from scratch can lead to unrelated videos and repeated introductions. Exploring resources by technology gives you a more organized place to compare channels and choose a subject to follow. It can reduce time spent deciding what to open next and make it easier to return to a learning thread, but progress still depends on the fit of the material and the practice you do alongside it.</p>
              <h3 className="mt-5 text-sm font-bold text-slate-900">Practical habits that help</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">
                <li>Set a small daily or weekly learning target you can keep.</li>
                <li>Complete a useful tutorial sequence before switching channels.</li>
                <li>Practise every important concept and build projects independently.</li>
                <li>Review earlier topics and organize links or notes for later.</li>
                <li>Use official documentation when you need exact or up-to-date details.</li>
              </ul>
            </article>

            <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2 sm:p-6">
              <h2 className="text-xl font-extrabold tracking-tight text-slate-950">Frequently asked questions</h2>
              <div className="mt-4 grid min-w-0 gap-3 md:grid-cols-2">
                {[
                  ["What is Codebricket Learning Hub?", "It is a directory for discovering external YouTube learning resources by programming language and technology. Use the filters and search to explore the guides currently listed."],
                  ["Are the YouTube tutorials free?", "The linked YouTube resources can be watched on YouTube without a purchase in many cases. YouTube access, ads, account requirements or creator offerings may vary, so check YouTube and the individual resource."],
                  ["Does Codebricket host these YouTube videos?", "No. Learning Hub links to external YouTube channels. The videos are hosted by their respective creators on YouTube, not by Codebricket."],
                  ["Can beginners use Learning Hub?", "Yes. Beginners can browse the available guides and check each channel’s playlists for introductory lessons and any prerequisites."],
                  ["How do I find tutorials for a particular programming language?", "Choose a language from the filter or type a language or topic into search. The available options depend on the guides currently listed."],
                  ["Should I follow multiple YouTube channels?", "You can compare explanations when you are stuck, but following one structured playlist at a time often makes it easier to build on what you have learned."],
                  ["Is watching tutorials enough to become a developer?", "Watching can explain concepts, but it does not replace writing, debugging and maintaining code. Practise independently and build projects to learn how ideas work together."],
                  ["How can I practise after watching a tutorial?", "Pause the video and recreate the example from memory. Change inputs, test edge cases, explain the output, then adapt the idea for a small project of your own."],
                ].map(([question, answer]) => <div key={question} className="min-w-0 rounded-xl bg-slate-50 p-4"><h3 className="break-words text-sm font-bold leading-6 text-slate-900">{question}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{answer}</p></div>)}
              </div>
            </article>
          </div>
        </section>
      </div>
    </Layout>
  );
}
