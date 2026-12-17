import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Box,
  GraduationCap,
  Zap,
  Users,
  FolderCode,
  WandSparkles,
  Youtube,
  BookOpen,
  FileText,
  CircleHelp,
  Route,
  LibraryBig,
  Sparkles,
} from "lucide-react";
export default function Banner() {
  const reduced = useReducedMotion();
  return (
    <section className="relative overflow-hidden px-5 pb-10 pt-10 sm:px-10 lg:pt-16">
      <div className="pointer-events-none absolute right-0 top-12 h-[600px] w-[750px] max-w-full rounded-full bg-gradient-to-br from-orange-100/60 via-violet-200/60 to-blue-100/40 blur-3xl" />
      <div className="relative mx-auto grid max-w-[1360px] items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-50 to-violet-50 px-4 py-2 text-[12px] font-medium text-slate-700">
            <Zap size={16} className="text-orange-500" />
            YOUR ALL-IN-ONE LEARNING PLATFORM
          </p>
          <h1 className="text-[36px] font-extrabold leading-[1.02] tracking-[-2.5px] text-slate-950 sm:text-[68px] xl:text-[82px]">
            Learn Smarter.
            <br />
            <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-blue-600 bg-clip-text text-transparent">
              Build Better.
            </span>
            <br />
            <span className="bg-gradient-to-r from-violet-600 via-blue-600 to-orange-500 bg-clip-text text-transparent">
              Grow Further.
            </span>
          </h1>
          <div
            aria-hidden="true"
            className="mt-3 h-1 w-3/4 -rotate-1 rounded-full bg-gradient-to-r from-orange-400 via-pink-400 to-violet-500"
          />
          <p className="mt-6 max-w-[600px] text-[15px] leading-relaxed text-slate-500 sm:text-[17px]">
            Explore programming notes, improve your coding skills, discover useful tutorials, prepare with exam roadmaps, practice quizzes, and build real-world projects with ready-to-use source code — everything you need to learn, create, and grow in one place.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Link
              to="/notes"
              className="group inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2.5 text-[13px] font-semibold text-white shadow-md shadow-slate-900/15 transition duration-200 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10">
                <BookOpen size={16} />
              </span>
              Explore Notes
              <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/service"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-orange-600 bg-orange-600 px-4 py-2.5 text-[13px] font-semibold text-white shadow-md shadow-orange-900/15 transition hover:-translate-y-0.5 hover:bg-orange-700 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2"
            >
              Explore Website Source Code <ArrowRight size={15} />
            </Link>
            <Link
              to="/builder"
              className="inline-flex items-center gap-3 rounded-2xl bg-emerald-700 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-emerald-200/60 transition hover:-translate-y-1 hover:bg-emerald-800"
            >
              <WandSparkles size={18} /> Build your website
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/coding-practice"
              className="inline-flex items-center gap-3 rounded-2xl border border-violet-200 bg-violet-50 px-6 py-4 text-sm font-bold text-violet-800 shadow-sm transition hover:-translate-y-1 hover:bg-violet-100"
            >
              <Code2 size={18} /> Practice coding in any language
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/learning-hub"
              className="group inline-flex items-center gap-3 rounded-2xl border border-red-200/80 bg-white px-6 py-4 text-sm font-bold text-slate-800 shadow-lg shadow-red-100/60 transition duration-200 hover:-translate-y-1 hover:border-red-300 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-red-600 text-white shadow-sm transition group-hover:scale-105">
                <Youtube size={17} />
              </span>
              YouTube Tutorials
              <ArrowRight size={17} className="text-red-600 transition group-hover:translate-x-1" />
            </Link>
            <Link
              to="/roadmap"
              className="inline-flex items-center gap-3 rounded-2xl border border-violet-200 bg-white px-6 py-4 text-sm font-bold text-violet-800 transition hover:-translate-y-1 hover:bg-violet-50"
            >
              <Route size={18} /> Roadmaps <ArrowRight size={17} />
            </Link>
            <Link
              to="/practice-quiz"
              className="inline-flex items-center gap-3 rounded-2xl border border-orange-200 bg-white px-6 py-4 text-sm font-bold text-orange-800 transition hover:-translate-y-1 hover:bg-orange-50"
            >
              <CircleHelp size={18} /> Quizzes <ArrowRight size={17} />
            </Link>
          </div>
          <div className="mt-7 flex items-center gap-4">
            <div className="flex -space-x-2">
              {["JS", "UI", "API", "DB"].map((name, i) => (
                <span
                  key={name}
                  className={
                    "flex h-10 w-10 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold " +
                    [
                      "bg-orange-100 text-orange-700",
                      "bg-violet-100 text-violet-700",
                      "bg-blue-100 text-blue-700",
                      "bg-emerald-100 text-emerald-700",
                    ][i]
                  }
                >
                  {name}
                </span>
              ))}
            </div>
            <p className="text-xs leading-6 text-slate-500">
              <strong className="block text-sm text-slate-950">
                Your next idea starts here.
              </strong>
              Source code. Real learning. More possibilities.
            </p>
          </div>
        </motion.div>
        <div className="relative mx-auto w-full max-w-[650px] px-1 pb-10 pt-12 sm:px-4 sm:py-12" aria-label="Codebricket learning dashboard preview">
          <div aria-hidden="true" className="absolute inset-x-8 bottom-10 top-8 rounded-full bg-gradient-to-br from-orange-200/50 via-violet-300/70 to-blue-100 blur-[1px]" />
          <div className="relative mx-auto w-[94%] overflow-hidden rounded-[22px] border border-white/90 bg-white shadow-2xl shadow-violet-300/50 sm:w-[88%] sm:rounded-[26px]">
            <div className="flex items-center justify-between border-b border-slate-100 bg-white px-3 py-3 sm:px-5">
              <span className="flex items-center gap-2 text-[11px] font-extrabold text-slate-950 sm:text-sm">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-violet-700 to-indigo-600 text-white"><BookOpen size={15} /></span>
                Codebricket <span className="font-medium text-slate-400">LEARNING HUB</span>
              </span>
              <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[8px] font-bold text-emerald-700 sm:text-[9px]"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> JS • UI • API • DB</span>
            </div>
            <div className="bg-gradient-to-br from-slate-50 via-white to-violet-50/70 p-3 sm:p-5">
              <div className="mb-3 flex items-end justify-between gap-2 sm:mb-4">
                <div>
                  <p className="text-[8px] font-bold uppercase tracking-[.16em] text-violet-600 sm:text-[9px]">YOUR LEARNING SPACE</p>
                  <h2 className="mt-1 text-sm font-extrabold tracking-tight text-slate-950 sm:text-lg">Explore. Learn. Improve.</h2>
                  <p className="mt-1 max-w-[250px] text-[8px] leading-relaxed text-slate-500 sm:text-[9px]">Your Learning Journey Starts Here. Learn. Practice. Build. Grow.</p>
                </div>
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-orange-100 text-orange-600 sm:h-9 sm:w-9"><Sparkles size={17} /></span>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                {[
                  [FileText, "Programming Notes", "Study Materials", "bg-violet-100 text-violet-700"],
                  [Code2, "Coding Practice", "Programming Challenges", "bg-blue-100 text-blue-700"],
                  [Youtube, "Learning Hub", "Video Tutorials", "bg-orange-100 text-orange-600"],
                  [CircleHelp, "Practice Quiz", "Test Your Knowledge", "bg-pink-100 text-pink-600"],
                ].map(([Icon, title, detail, color]) => (
                  <div key={title} className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-100 bg-white p-2 shadow-[0_7px_20px_-18px_rgba(40,45,80,.35)] sm:gap-3 sm:rounded-2xl sm:p-3">
                    <span className={"grid h-8 w-8 shrink-0 place-items-center rounded-lg sm:h-10 sm:w-10 sm:rounded-xl " + color}><Icon size={17} /></span>
                    <span className="min-w-0"><span className="block truncate text-[9px] font-bold text-slate-800 sm:text-[11px]">{title}</span><span className="mt-0.5 block truncate text-[8px] text-slate-500 sm:text-[9px]">{detail}</span></span>
                    <ArrowRight size={12} className="ml-auto shrink-0 text-slate-400" />
                  </div>
                ))}
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2 sm:mt-3 sm:gap-3">
                {[
                  [Route, "Roadmap", "Structured Learning Paths", "text-violet-600 bg-violet-50"],
                  [FolderCode, "Website Projects", "Build Real Projects", "text-orange-600 bg-orange-50"],
                  [LibraryBig, "Developer Resources", "Tools & Learning Resources", "text-blue-600 bg-blue-50"],
                ].map(([Icon, title, detail, color]) => (
                  <div key={title} className="flex min-w-0 flex-col items-center gap-1 rounded-xl border border-slate-100 bg-white px-1.5 py-2 text-center sm:flex-row sm:justify-center sm:gap-2 sm:rounded-2xl sm:px-2.5 sm:py-2.5">
                    <span className={"grid h-7 w-7 shrink-0 place-items-center rounded-lg " + color}><Icon size={15} /></span>
                    <span className="min-w-0"><span className="block line-clamp-2 text-[7px] font-semibold text-slate-600 sm:text-[9px]">{title}</span><span className="mt-0.5 block line-clamp-2 text-[6px] leading-tight text-slate-400 sm:text-[8px]">{detail}</span></span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="absolute -left-1 top-5 hidden items-center gap-2 rounded-2xl border border-white bg-white/95 px-3 py-2.5 text-[10px] font-bold text-slate-700 shadow-lg shadow-violet-200/50 sm:flex">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-violet-100 text-violet-700"><BookOpen size={17} /></span>JS • UI • API • DB
          </div>
          <div className="absolute -right-1 bottom-14 hidden items-center gap-2 rounded-2xl border border-white bg-white/95 px-3 py-2.5 text-[10px] font-bold text-slate-700 shadow-lg shadow-orange-200/50 sm:flex">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-orange-100 text-orange-600"><Code2 size={17} /></span>Your Learning Journey Starts Here.
          </div>
        </div>
      </div>
      <div className="relative mx-auto mt-8 grid max-w-[1360px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          [
            Box,
            "Programming Notes",
            "Learn with structured study materials.",
            "bg-orange-50 text-orange-500",
          ],
          [
            GraduationCap,
            "Coding Practice",
            "Strengthen your problem-solving skills.",
            "bg-violet-50 text-violet-600",
          ],
          [
            Zap,
            "Learn & Grow",
            "Discover tutorials and useful resources.",
            "bg-pink-50 text-pink-500",
          ],
          [
            Users,
            "Build Real Projects",
            "Explore ready-to-use website source code.",
            "bg-blue-50 text-blue-500",
          ],
        ].map(([Icon, title, copy, color]) => (
          <div
            key={title}
            className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white/90 p-5 shadow-[0_8px_35px_-20px_rgba(40,45,80,0.25)]"
          >
            <div className={"rounded-2xl p-4 " + color}>
              <Icon size={28} />
            </div>
            <div>
              <h2 className="text-[13px] font-bold text-slate-950">{title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                {copy}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
