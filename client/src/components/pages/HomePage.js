import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import axios from "axios";
import Layout from "../Layout/Layout";
import Banner from "./Banner";
import Services from "./Services";
import LearningCategories from "./LearningCategories";
import LatestProgrammingNotes from "./LatestProgrammingNotes";
import CodingPracticeSection from "./CodingPracticeSection";
import WebsiteBuilderSection from "./WebsiteBuilderSection";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Smartphone,
  LayoutGrid,
  Code2,
  Youtube,
  Plus,
  Minus,
} from "lucide-react";
import { FaReact, FaNodeJs } from "react-icons/fa";
const HomepageResourceSection = lazy(() => import("./HomepageResourceSection"));
export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [tutorials, setTutorials] = useState([]);
  const [tutorialsLoading, setTutorialsLoading] = useState(true);
  const [tutorialsError, setTutorialsError] = useState("");
  const tutorialSliderRef = useRef(null);
  const faqs = [
    ["What is Codebricket?", "Codebricket is a programming learning platform designed to help students and developers explore study materials, improve coding skills, discover video tutorials, prepare through learning roadmaps, and build real-world projects."],
    ["Can beginners use Codebricket?", "Absolutely. Beginners can start by exploring programming notes and learning resources, understand fundamental concepts, practice coding challenges, and gradually develop their technical skills."],
    ["What learning resources are available on Codebricket?", "Codebricket brings together programming notes, coding practice, video tutorials, practice quizzes, exam roadmaps, developer resources, and ready-to-use website projects."],
    ["Where can I find programming notes and study materials?", "Visit the Programming Notes section to explore available study materials and technical topics. You can use these resources to understand programming concepts and strengthen your fundamentals."],
    ["What is the Learning Hub?", "The Learning Hub helps users discover useful YouTube tutorials and programming learning channels. It includes resources for understanding development concepts and finding guidance for common coding errors."],
    ["Can I practice programming on Codebricket?", "Yes. Explore Coding Practice to work on programming challenges, improve problem-solving abilities, and strengthen your understanding through practical exercises."],
    ["What is the purpose of Practice Quiz?", "Practice Quiz allows learners to test their understanding of available topics through interactive quizzes and identify areas where they can improve."],
    ["What is the Roadmap section?", "Roadmap provides structured learning guidance and available preparation resources to help users understand what to study and how to organize their preparation."],
    ["Can I explore real-world website projects?", "Yes. The Website Projects section showcases available ready-to-use website projects and source code. Explore project details and technologies before choosing a project."],
    ["How should I get started with Codebricket?", "Start with a programming topic that interests you. Explore its notes, discover relevant tutorials, practice coding challenges, test your knowledge with quizzes, and gradually work on projects."],
  ];
  useEffect(() => {
    const controller = new AbortController();
    axios.get("/api/v1/learning-tutorials", { signal: controller.signal })
      .then(({ data }) => {
        if (controller.signal.aborted) return;
        const sorted = (Array.isArray(data) ? data : []).slice().sort((a, b) => {
          const dateA = new Date(a.createdAt || 0).getTime();
          const dateB = new Date(b.createdAt || 0).getTime();
          return (Number.isFinite(dateB) ? dateB : 0) - (Number.isFinite(dateA) ? dateA : 0);
        });
        setTutorials(sorted.slice(0, 4));
      })
      .catch(() => {
        if (!controller.signal.aborted) setTutorialsError("Tutorials could not be loaded right now. Please try again soon.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setTutorialsLoading(false);
      });
    return () => controller.abort();
  }, []);
  return (
    <Layout>
      <Banner />
      <LearningCategories homePage />
      <LatestProgrammingNotes />
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-red-50/20 to-white px-4 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14" aria-labelledby="home-tutorials-heading">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-red-100/50 blur-3xl" />
        <div className="relative mx-auto max-w-[1360px]">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50/80 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[.15em] text-red-700 sm:text-[10px]">
                <Youtube size={14} /> LEARN WITH VIDEO TUTORIALS
              </span>
              <h2 id="home-tutorials-heading" className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-slate-950 sm:mt-4 sm:text-3xl lg:text-4xl">
                Learn Something <span className="bg-gradient-to-r from-red-600 to-violet-600 bg-clip-text text-transparent">New Today</span>
              </h2>
              <p className="mt-2 max-w-2xl text-xs leading-5 text-slate-600 sm:mt-3 sm:text-sm sm:leading-6">
                Discover helpful programming tutorials, expert guidance, and practical learning resources to improve your development skills.
              </p>
            </div>
            {!tutorialsLoading && tutorials.length > 1 && (
              <div className="hidden items-center gap-2 md:flex lg:hidden">
                <button type="button" aria-label="Scroll tutorials left" onClick={() => tutorialSliderRef.current?.scrollBy({ left: -300, behavior: "smooth" })} className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-red-200 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400">
                  <ChevronLeft size={18} />
                </button>
                <button type="button" aria-label="Scroll tutorials right" onClick={() => tutorialSliderRef.current?.scrollBy({ left: 300, behavior: "smooth" })} className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-red-200 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400">
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>

          {tutorialsError && <p role="alert" className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-800 sm:text-sm">{tutorialsError}</p>}

          {tutorialsLoading ? (
            <div role="status" aria-label="Loading tutorials" className="flex min-w-0 snap-x snap-mandatory gap-4 overflow-hidden">
              {Array.from({ length: 4 }, (_, index) => <div key={index} className="flex min-h-[230px] w-[82%] min-w-0 shrink-0 snap-start flex-col rounded-2xl border border-slate-200 bg-white p-3.5 sm:min-h-[250px] sm:w-[47%] sm:p-5 md:w-[31%] lg:w-auto lg:flex-1"><div className="flex items-center justify-between"><div className="h-9 w-9 animate-pulse rounded-xl bg-red-50"/><div className="h-3 w-20 animate-pulse rounded bg-slate-100"/></div><div className="mt-5 h-4 w-4/5 animate-pulse rounded bg-slate-100"/><div className="mt-2 h-4 w-3/5 animate-pulse rounded bg-slate-100"/><div className="mt-3 h-3 animate-pulse rounded bg-slate-100"/><div className="mt-2 h-3 w-5/6 animate-pulse rounded bg-slate-100"/><div className="mt-2 h-3 w-2/3 animate-pulse rounded bg-slate-100"/><div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4"><div className="h-3 w-24 animate-pulse rounded bg-slate-100"/><div className="h-9 w-28 animate-pulse rounded-lg bg-red-50"/></div></div>)}
            </div>
          ) : tutorials.length > 0 ? (
            <div ref={tutorialSliderRef} className="flex min-w-0 snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:pb-0">
              {tutorials.map((tutorial) => (
                <article key={tutorial._id} className="group flex min-h-[230px] w-[82%] min-w-0 shrink-0 snap-start flex-col rounded-2xl border border-slate-200 bg-white p-3.5 shadow-[0_12px_34px_-28px_rgba(30,41,59,.5)] transition duration-200 hover:-translate-y-1 hover:border-red-100 hover:shadow-lg sm:min-h-[250px] sm:w-[47%] sm:p-5 md:w-[31%] lg:w-auto">
                    <div className="flex items-center justify-between gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-red-50 text-red-600 sm:h-10 sm:w-10 sm:rounded-2xl"><Youtube size={18} /></span>
                      <span className="text-[9px] font-bold uppercase tracking-[.13em] text-slate-400 sm:text-[10px]">Video tutorial</span>
                    </div>
                    <h3 className="mt-4 line-clamp-2 break-words text-sm font-extrabold leading-snug text-slate-950 sm:mt-5 sm:text-base">{tutorial.title}</h3>
                    <p className="mt-2 line-clamp-3 break-words text-[11px] leading-4 text-slate-600 sm:mt-2.5 sm:text-xs sm:leading-5">{tutorial.description}</p>
                    <div className="mt-auto flex min-w-0 items-end justify-between gap-2 border-t border-slate-100 pt-3 sm:pt-4">
                      <div className="min-w-0"><p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400 sm:text-[10px]">YouTube channel</p><p className="mt-0.5 truncate text-[11px] font-bold text-slate-800 sm:text-xs">{tutorial.channelName}</p></div>
                      <a href={tutorial.channelUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg bg-red-600 px-2.5 text-[10px] font-bold text-white transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 sm:min-h-10 sm:gap-2 sm:rounded-xl sm:px-3 sm:text-xs">Watch Tutorial <ArrowUpRight size={14}/></a>
                    </div>
                </article>
              ))}
            </div>
          ) : (
            !tutorialsError && <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-9 text-center sm:py-12">
              <span className="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-red-50 text-red-600"><Youtube size={20}/></span>
              <h3 className="mt-3 text-sm font-bold text-slate-900 sm:text-base">New tutorials are on the way</h3>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">Explore the Learning Hub to browse available video resources.</p>
            </div>
          )}

          <div className="mt-5 flex justify-center sm:mt-6">
            <Link to="/learning-hub" className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-200 hover:text-violet-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 sm:text-sm">Explore All Tutorials <ArrowRight size={15} className="transition group-hover:translate-x-0.5"/></Link>
          </div>
        </div>
      </section>
      <Suspense fallback={<div className="h-56" aria-hidden="true" />}>
        <HomepageResourceSection kind="quiz" />
      </Suspense>
      <Suspense fallback={<div className="h-56" aria-hidden="true" />}>
        <HomepageResourceSection kind="roadmap" />
      </Suspense>
      <CodingPracticeSection />
      <WebsiteBuilderSection />
      <section className="mx-auto max-w-[1360px] border-t border-slate-100 px-5 py-9 sm:px-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-[10px] font-medium tracking-wider text-slate-500">
              BROWSE BY CATEGORY
            </p>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Popular Project{" "}
              <span className="text-orange-500">Categories</span>
            </h2>
          </div>
          <Link
            to="/service"
            className="flex items-center gap-3 rounded-full border border-slate-200 px-5 py-3 text-xs font-semibold"
          >
            View All Projects <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            [Layers, "Full Stack"],
            [FaReact, "React"],
            [Code2, "Next.js"],
            [FaNodeJs, "Node.js"],
            [Smartphone, "Mobile"],
            [LayoutGrid, "UI Templates"],
          ].map(([Icon, title]) => (
            <Link
              key={title}
              to={
                "/service?q=" +
                encodeURIComponent(
                  title === "Full Stack"
                    ? "full"
                    : title === "UI Templates"
                      ? "template"
                      : title,
                )
              }
              className="group flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="rounded-xl bg-violet-50 p-2 text-violet-600">
                <Icon size={24} />
              </span>
              <div>
                <h3 className="text-xs font-bold text-slate-950">{title}</h3>
                <p className="mt-1 text-[10px] text-slate-500">
                  Explore projects
                </p>
              </div>
              <ArrowRight size={14} className="ml-auto text-slate-400" />
            </Link>
          ))}
        </div>
      </section>
      <Services />
      <section className="mx-auto max-w-[1360px] px-5 py-12 sm:px-10 sm:py-16">
        <div className="relative overflow-hidden rounded-[30px] border border-slate-200 bg-gradient-to-br from-white via-violet-50/70 to-orange-50/80 p-6 shadow-sm sm:p-10 lg:p-12">
          <div aria-hidden="true" className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-violet-200/30 blur-3xl" />
          <div className="relative">
            <div className="max-w-2xl"><span className="inline-flex rounded-full border border-violet-100 bg-white/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.18em] text-violet-700">Learn · Practise · Build</span><h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">Make your next coding step <span className="text-violet-600">clear and practical.</span></h2><p className="mt-4 text-sm leading-7 text-slate-600">Move between explanations, deliberate practice and real project examples. Each kind of resource supports a different part of learning, so you can choose what helps with the question in front of you.</p></div>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {[["01","Build a foundation","Follow a roadmap to see how topics connect. Use notes to unpack a concept, its examples and its vocabulary.","bg-violet-100 text-violet-700"],["02","Test your understanding","Try a coding challenge or quiz before opening a hint. Use the result to decide what to revisit and what you can explain confidently.","bg-orange-100 text-orange-700"],["03","Learn from working examples","Explore project pages to see how interface pieces and application structure fit together. Adapt examples carefully and test your changes.","bg-emerald-100 text-emerald-700"]].map(([number,title,text,color])=><article key={number} className="group rounded-2xl border border-white/90 bg-white/85 p-5 shadow-[0_12px_35px_-24px_rgba(30,41,59,.35)] transition hover:-translate-y-1 hover:shadow-lg sm:p-6"><span className={"inline-flex h-9 w-9 items-center justify-center rounded-xl text-xs font-extrabold " + color}>{number}</span><h3 className="mt-4 text-base font-bold tracking-tight text-slate-950">{title}</h3><p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">{text}</p></article>)}
            </div>
            <div className="mt-6 max-w-4xl border-t border-slate-200/80 pt-5">
              <h3 className="text-sm font-bold text-slate-950 sm:text-base">
                A practical way to study a project
              </h3>
              <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
                When exploring source code, first identify the project’s purpose
                and how to run it. Then trace one feature from its interface to
                the code and data behind it. Make one small change, run the
                project, and observe the result. This connects ideas from notes
                and tutorials to decisions in a working application, while
                giving you a focused way to practise debugging.
              </p>
            </div>
            <p className="mt-6 max-w-4xl text-xs leading-6 text-slate-500">A useful routine is simple: learn one idea, practise it without copying, then apply it in a small project. Return to earlier material when a new step raises a question—that is part of building a durable foundation.</p>
            <nav aria-label="Explore Codebricket learning and website tools" className="mt-6 flex flex-wrap gap-2 border-t border-slate-200/80 pt-5">
              {[["Developer roadmaps","/roadmap"],["Programming quizzes","/practice-quiz"],["Online coding practice","/coding-practice"],["Website builder","/builder"]].map(([label,to])=><Link key={to} to={to} className="inline-flex items-center gap-2 rounded-full border border-white bg-white/90 px-4 py-2.5 text-[11px] font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-200 hover:text-violet-700">{label}<ArrowRight size={13}/></Link>)}
            </nav>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1360px] px-5 pb-12 sm:px-10 sm:pb-16" aria-labelledby="codebricket-feature-guide">
        <div className="relative overflow-hidden rounded-[30px] border border-slate-200 bg-gradient-to-br from-white via-white to-violet-50/70 p-5 text-slate-900 shadow-[0_18px_55px_-35px_rgba(76,29,149,.28)] sm:p-8 lg:p-10">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-violet-200/50 blur-3xl" />
          <div className="relative">
            <div className="max-w-3xl">
              <span className="inline-flex rounded-full border border-violet-100 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.16em] text-violet-700 shadow-sm sm:text-xs">A guide to Codebricket</span>
              <h2 id="codebricket-feature-guide" className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">Learn a concept. Practise it. Build with it.</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">Codebricket brings together free YouTube learning guides, study notes, guided roadmaps, quizzes, coding challenges, website-building tools and ready-made source-code projects. Use one resource to answer the question you have now, then move to another when you are ready to apply the idea.</p>
            </div>

            <div className="mt-7 grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {[
                ["Programming notes", "Browse by category or search for a topic. Read to understand the purpose of a concept, explain it in your own words, then make a small example and keep track of questions to revisit.", "/notes", "READ & UNDERSTAND", "text-violet-700"],
                ["YouTube tutorials", "Find free programming courses more easily. Browse curated learning guides by language, discover recommended YouTube channels, and open lessons directly on YouTube.", "/learning-hub", "LEARN FOR FREE", "text-red-700"],
                ["Developer roadmaps", "Choose a learning path and use its steps to organize what to study next. Check unfamiliar prerequisites, practise one milestone at a time, and move forward when you can explain and apply the idea.", "/roadmap", "PLAN YOUR NEXT STEP", "text-blue-700"],
                ["Practice quizzes", "Use a quiz to check recall and notice which concepts need more work. After each attempt, review why an answer fits; treat guesses and mistakes as prompts for a fresh example, not just a score.", "/practice-quiz", "CHECK YOUR UNDERSTANDING", "text-orange-700"],
                ["Coding practice & DSA", "After signing in, choose challenges by available topic, language and difficulty. Read the examples and constraints, plan an approach, then implement and review it. Algorithm practice can include patterns such as arrays, strings, hash maps and dynamic programming, depending on the challenges available.", "/coding-practice", "SOLVE & DEBUG", "text-emerald-700"],
                ["Website Builder", "Sign in to start from a template or a blank canvas. Arrange page sections, edit text and images, adjust the visual theme, create pages, and preview at desktop, tablet and mobile sizes before publishing.", "/builder", "DESIGN & PUBLISH", "text-pink-700"],
                ["Source-code projects", "Browse project types, compare each description and available preview, then use a suitable codebase to study how a site is put together. Check the individual project details and setup instructions because files and requirements vary.", "/service", "EXPLORE EXAMPLES", "text-sky-700"],
              ].map(([title, text, to, label, labelColor]) => (
                <Link key={to} to={to} className="group flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-950/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:p-5">
                  <span className={"text-[9px] font-extrabold uppercase tracking-[.13em] " + labelColor}>{label}</span>
                  <h3 className="mt-3 text-base font-bold leading-snug text-slate-950 sm:text-lg">{title}</h3>
                  <p className="mt-2 flex-1 text-xs leading-6 text-slate-600 sm:text-sm">{text}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-violet-700">Explore <ArrowRight size={14} className="transition group-hover:translate-x-1" /></span>
                </Link>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-white/85 p-4 shadow-sm sm:p-6">
              <h3 className="text-sm font-bold text-slate-900 sm:text-base">A practical way to use the resources together</h3>
              <div className="mt-4 grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[["1 · Learn", "Use a note to clarify one concept and its purpose."], ["2 · Organize", "Find where the concept fits in a roadmap and check prerequisites."], ["3 · Practise", "Test your understanding with a quiz, then solve a related coding challenge."], ["4 · Apply", "Use the idea in a small build or study it in a project’s source code."]].map(([title, text]) => (
                  <div key={title} className="min-w-0 rounded-xl border border-slate-200/80 bg-gradient-to-br from-violet-50/70 to-white p-3 sm:p-4">
                    <h4 className="text-xs font-bold text-violet-800 sm:text-sm">{title}</h4>
                    <p className="mt-1.5 text-xs leading-5 text-slate-600">{text}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 border-t border-slate-200 pt-4 text-xs leading-6 text-slate-500">You can start anywhere. If practice exposes a gap, return to a note or an earlier roadmap step; if a concept feels clear, try implementing it independently.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1360px] px-5 pb-14 sm:px-10 sm:pb-20" aria-labelledby="home-faq-heading">
        <div className="grid gap-8 rounded-[30px] border border-slate-200 bg-gradient-to-br from-white via-white to-violet-50/50 p-5 shadow-[0_20px_60px_-44px_rgba(55,40,100,.4)] sm:gap-10 sm:p-8 lg:grid-cols-[.82fr_1.18fr] lg:gap-12 lg:p-10">
          <div className="flex flex-col">
            <span className="inline-flex w-fit rounded-full border border-violet-100 bg-violet-50/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.16em] text-violet-700">A GUIDE TO CODEBRICKET</span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">Learn <span className="text-violet-700">•</span> Practice <span className="text-orange-500">•</span> Build</h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-600 sm:text-base">Your space to explore programming, strengthen your skills, and turn ideas into real projects.</p>
            <div className="mt-7 rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50/90 via-white to-orange-50/70 p-4 sm:mt-9 sm:p-5">
              <p className="text-[10px] font-extrabold uppercase tracking-[.14em] text-violet-700">A flexible way to keep learning</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Study materials", "Coding challenges", "Video tutorials", "Real projects"].map((item) => (
                  <span key={item} className="rounded-full border border-white bg-white/90 px-3 py-2 text-[10px] font-semibold text-slate-700 shadow-sm sm:text-xs">{item}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="min-w-0">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full border border-violet-100 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.16em] text-violet-700 shadow-sm">GET TO KNOW US</span>
              <h2 id="home-faq-heading" className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">Frequently Asked Questions</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">Everything you need to know about learning, practicing, and building with Codebricket.</p>
            </div>
          <div className="mt-6 space-y-3 sm:mt-7">
            {faqs.map(([question, answer], index) => {
              const isOpen = openFaq === index;
              const questionId = `home-faq-question-${index + 1}`;
              const answerId = `home-faq-answer-${index + 1}`;
              return (
                <article key={question} className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/90 transition-colors duration-200 hover:border-violet-200">
                  <h3>
                    <button id={questionId} type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => setOpenFaq(isOpen ? null : index)} className="flex w-full items-center justify-between gap-4 p-4 text-left text-sm font-bold leading-6 text-slate-900 transition-colors hover:text-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-500 sm:px-5 sm:py-4 sm:text-base">
                      <span>{question}</span>
                      <span className={"flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors " + (isOpen ? "bg-violet-100 text-violet-700" : "bg-slate-50 text-slate-500")} aria-hidden="true">{isOpen ? <Minus size={16}/> : <Plus size={16}/>}</span>
                    </button>
                  </h3>
                  <div id={answerId} role="region" aria-labelledby={questionId} aria-hidden={!isOpen} className={"grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none " + (isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                    <div className="min-h-0 overflow-hidden"><p className="px-4 pb-4 pr-12 text-sm leading-6 text-slate-600 sm:px-5 sm:pb-5">{answer}</p></div>
                  </div>
                </article>
              );
            })}
          </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
