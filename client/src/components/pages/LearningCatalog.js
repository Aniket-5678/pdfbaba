import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Layout from "../Layout/Layout";
import { Route, Brain, ArrowRight, Layers, Clock3, BookOpen, Code2, Target, Lightbulb, CheckCircle2 } from "lucide-react";
import { PageHero, SearchBox, Status, Reveal, panel } from "./PageKit";
export default function LearningCatalog({ quiz = false }) {
  const [items, setItems] = useState([]),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [query, setQuery] = useState(""),
    [category, setCategory] = useState("All"),
    [page, setPage] = useState(1);
  useEffect(() => {
    const c = new AbortController();
    axios
      .get(quiz ? "/api/v1/quizzes/all" : "/api/v1/roadmaps", {
        signal: c.signal,
      })
      .then((r) => setItems(Array.isArray(r.data) ? r.data : []))
      .catch((e) => {
        if (e.code !== "ERR_CANCELED")
          setError(
            "Couldn't load " +
              (quiz ? "quizzes" : "roadmaps") +
              ". Please refresh to try again.",
          );
      })
      .finally(() => setLoading(false));
    return () => c.abort();
  }, [quiz]);
  const categories = [
    "All",
    ...new Set(items.map((x) => x.category).filter(Boolean)),
  ];
  const filtered = items.filter(
    (x) =>
      (category === "All" || x.category === category) &&
      [x.title, x.category, x.description, x.slug]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const count = Math.ceil(filtered.length / 9);
  const Icon = quiz ? Brain : Route;
  const examFaqs = [
    ["What is an exam preparation roadmap?", "It is a sequence of study steps that helps you organize preparation over time. Use it to plan topics and review, while checking the relevant exam's official syllabus for what is actually required."],
    ["How can beginners start preparing for an examination?", "Start by confirming the exam you intend to take, then read its latest official notification and syllabus. Note the format and dates, assess what you already know, and begin with a manageable weekly plan."],
    ["How should students create a daily study timetable?", "Work backwards from your available study hours and other commitments. Assign specific topics to focused blocks, include short breaks and review time, and leave some space for catch-up rather than filling every minute."],
    ["Why is syllabus analysis important?", "The syllabus defines the scope of preparation. Breaking it into topics helps you plan coverage, spot unfamiliar areas and avoid spending too much time on material that is outside the stated requirements."],
    ["How useful are previous-year question papers?", "Where they are available, past papers help you practise the question format, pacing and application of concepts. Treat them as practice material; they do not guarantee which questions or topics will appear next."],
    ["How frequently should students revise?", "Revisit material regularly instead of waiting until the end. A brief review after learning, followed by spaced reviews over the coming days and weeks, can help you identify what needs more practice."],
    ["How can students track their preparation progress?", "Keep a simple topic list with statuses such as not started, studying and ready to review. Record practice results and recurring mistakes, then use that evidence to adjust next week's plan."],
    ["Where should students verify official exam updates?", "Use the official website of the examination authority and its published notifications. Check those sources for current eligibility, application dates, exam pattern and syllabus before acting."],
  ];
  const quizFaqs = [
    ["What is Codebricket Practice Quiz?", "It is a page for browsing topic-based programming quizzes, answering questions and reviewing your understanding through practice."],
    ["Are the programming quizzes free?", "You can browse and start the quizzes available on this page without a payment prompt. The catalog shows the quizzes currently provided by Codebricket."],
    ["Which programming topics can I practise?", "Available topics are shown in the quiz cards and category filters. The selection can change as quizzes are added or updated, so use the live list on this page."],
    ["Are the quizzes suitable for beginners?", "The page includes quizzes across its available topics. Read each quiz title and description to choose a starting point that matches your familiarity, and review foundational material when needed."],
    ["Can quizzes help improve programming knowledge?", "They can help you check recall, practise reasoning and notice gaps. Pair quiz practice with explanations, coding exercises and projects to build deeper understanding."],
    ["How should I prepare before taking a quiz?", "Review the topic basics, then try to reason through each question before looking at the choices. Choose a quiz that fits your current level and take enough time to think."],
    ["What should I do after getting an incorrect answer?", "Identify the concept behind the question, review a reliable explanation and try a new example. Return to similar practice later to check whether the idea is clearer."],
    ["Are programming quizzes useful for technical interviews?", "They can help revise concepts and practise structured reasoning, but they do not replace hands-on coding, project experience or interview practice."],
  ];
  return (
    <Layout>
      {quiz ? (
        <section className="relative overflow-hidden border-b border-violet-100 bg-gradient-to-br from-orange-50/70 via-white to-violet-100/70 px-5 py-9 sm:px-10 sm:py-12 lg:py-14">
          <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
            <div className="min-w-0">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-[10px] font-bold tracking-[.15em] text-violet-700 sm:text-xs"><Brain size={14}/> PRACTICE &amp; GROW</p>
              <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">Test Your Programming Knowledge with <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-violet-600 bg-clip-text text-transparent">Free Practice Quizzes</span></h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">Codebricket Practice Quiz helps students and developers check their understanding of programming concepts through topic-based questions. Regular practice can reveal gaps, strengthen technical understanding and build the problem-solving habits that grow with use.</p>
              <a href="#quiz-catalog" className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-violet-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-200">Explore available quizzes <ArrowRight size={16}/></a>
            </div>
            <div className="min-w-0 rounded-[26px] border border-violet-100 bg-white/90 p-4 shadow-[0_20px_55px_-32px_rgba(55,40,100,.45)] sm:p-6">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700"><Code2 size={20}/></span><div><p className="text-[10px] font-bold uppercase tracking-[.15em] text-violet-700">A focused learning loop</p><h2 className="mt-0.5 text-base font-extrabold text-slate-950 sm:text-lg">Practise, understand, improve</h2></div></div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {[[BookOpen, "Choose a topic", "Start with a concept you want to understand better."], [Lightbulb, "Think it through", "Reason about the question before selecting an answer."], [Target, "Review the result", "Use uncertainty and mistakes to choose what to revisit."]].map(([StepIcon, title, copy], index) => (
                  <div key={title} className="flex min-w-0 items-start gap-3 rounded-2xl bg-slate-50 p-3 sm:p-3.5"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-violet-700 shadow-sm"><StepIcon size={16}/></span><div className="min-w-0"><p className="text-[9px] font-extrabold uppercase tracking-wider text-orange-600">STEP 0{index + 1}</p><h3 className="mt-0.5 text-xs font-bold text-slate-900 sm:text-sm">{title}</h3><p className="mt-1 text-[11px] leading-5 text-slate-600 sm:text-xs">{copy}</p></div></div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : (
      <PageHero
        eyebrow={quiz ? "PRACTICE & GROW" : "YOUR LEARNING JOURNEY"}
        title={quiz ? "Small challenges." : "Explore Exam Preparation"}
        accent={quiz ? "Bigger skills." : "Roadmaps"}
        description={
          quiz
            ? "Put your knowledge to the test. Choose a topic, take a focused quiz, and learn from every answer."
            : "An exam preparation roadmap turns a broad syllabus into manageable study steps. Use it to plan focused sessions, practise steadily and keep track of topics to revisit; confirm every exam requirement against current official information."
        }
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="rounded-full border border-violet-200 bg-white px-4 py-2 text-xs font-semibold text-violet-700">
            {loading
              ? "Loading..."
              : items.length +
                " " +
                (quiz ? "practice quizzes" : "learning paths")}
          </span>
          <span className="rounded-full bg-white px-4 py-2 text-xs text-slate-500">
            {quiz ? "Review your answers" : "Learn step by step"}
          </span>
        </div>
      </PageHero>
      )}
      {quiz && (
        <section className="mx-auto max-w-7xl px-5 pt-8 sm:px-10 sm:pt-10" aria-labelledby="quiz-introduction">
          <div className="grid gap-5 rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
            <div><span className="text-[10px] font-bold uppercase tracking-[.16em] text-violet-700">Build understanding through practice</span><h2 id="quiz-introduction" className="mt-2 text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">Learn and Practise Programming Through Quizzes</h2><p className="mt-3 text-sm leading-7 text-slate-600">A quiz gives you a chance to retrieve ideas from memory and apply them to a specific question. Reviewing your choices helps you evaluate what you understand, spot concepts that need another look and decide what to practise next. Use quizzes as one part of learning: combine them with reading, writing code and building small projects.</p></div>
            <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1">{[[CheckCircle2,"Reinforce concepts"],[Target,"Notice knowledge gaps"],[Code2,"Practise problem solving"]].map(([BenefitIcon,label])=><div key={label} className="flex items-center gap-2 rounded-xl bg-violet-50/70 px-3 py-2.5 text-xs font-semibold text-slate-700"><BenefitIcon size={15} className="shrink-0 text-violet-700"/>{label}</div>)}</div>
          </div>
        </section>
      )}
      {!quiz && (
        <section className="mx-auto max-w-7xl px-5 pt-9 sm:px-10" aria-labelledby="exam-roadmap-intro">
          <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <span className="text-[10px] font-bold uppercase tracking-[.17em] text-violet-700">Plan with purpose</span>
            <h2 id="exam-roadmap-intro" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">A practical structure for steady preparation</h2>
            <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600">An exam roadmap is a planning aid: it breaks preparation into topics and actions that can be scheduled, practised and reviewed. A structure makes it easier to balance subjects, understand how the published exam pattern shapes your practice, and see which syllabus areas still need attention. Set realistic daily and weekly goals, keep a record of completed study and questions to revisit, and leave room to adjust the plan as you learn more about your pace.</p>
            <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600">Consistent practice helps you apply ideas, while spaced revision brings earlier topics back before they fade. Use this page to organize your approach; the examination authority remains the source for exam-specific requirements.</p>
          </div>
        </section>
      )}
      <section className="mx-auto max-w-7xl px-5 pt-9 sm:px-10">
        <div className="overflow-hidden rounded-[28px] border border-violet-100 bg-gradient-to-br from-white via-violet-50/70 to-orange-50/70 p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[.75fr_1.25fr] lg:items-center">
            <div><span className="text-[10px] font-bold uppercase tracking-[.17em] text-violet-700">{quiz ? "Practice with purpose" : "A path you can actually follow"}</span><h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950">{quiz ? "Turn each question into useful feedback." : "Move from a first concept to confident practice."}</h2><p className="mt-3 text-sm leading-7 text-slate-600">{quiz ? "A quiz is most useful when you slow down enough to understand why an answer fits. Use each attempt to decide what to study next." : "A roadmap gives topics an order. Your own examples and small projects turn that sequence into working knowledge."}</p></div>
            <div className="grid gap-3 sm:grid-cols-3">{(quiz ? [["01 · Before","Recall first","Try to answer from what you know before looking for clues in the options."],["02 · During","Read precisely","Notice words that set conditions, limits or exceptions in the question."],["03 · After","Review the idea","For every miss, identify the concept and practise it again in a fresh example."]] : [["01 · Orient","Find the starting point","Check the level and early steps; revisit prerequisites that are unfamiliar."],["02 · Practise","Make each step concrete","Turn a new idea into a short example and write down what surprised you."],["03 · Connect","Use the skill in context","Combine related steps in a small project and return to gaps you discover."]]).map(([label,title,text])=><article key={label} className="rounded-2xl border border-white bg-white/85 p-4 shadow-sm"><span className="text-[9px] font-extrabold uppercase tracking-[.12em] text-orange-600">{label}</span><h3 className="mt-2 text-sm font-bold text-slate-900">{title}</h3><p className="mt-2 text-xs leading-5 text-slate-600">{text}</p></article>)}</div>
          </div>
        </div>
      </section>
      <section id={quiz ? "quiz-catalog" : undefined} className="mx-auto max-w-7xl px-5 py-10 sm:px-10">
        {quiz && <div className="mb-5"><span className="text-[10px] font-bold uppercase tracking-[.16em] text-violet-700">Choose a starting point</span><h2 className="mt-1 text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">Explore quiz categories</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">Use the available category filters to find a topic that matches your interests and current experience. Quiz cards include their titles and descriptions to help you decide what to try.</p></div>}
        <div className="mb-7 flex flex-col justify-between gap-5 lg:flex-row">
          <SearchBox
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder={
              quiz ? "Search quizzes and topics" : "Search roadmaps and skills"
            }
            label={quiz ? "Search quizzes" : "Search roadmaps"}
          />
          <div className="flex max-w-full gap-2 overflow-x-auto pb-2">
            {categories.map((c) => (
              <button
                key={c}
                aria-pressed={c === category}
                onClick={() => {
                  setCategory(c);
                  setPage(1);
                }}
                className={
                  "shrink-0 rounded-full border px-4 py-2 text-xs font-semibold " +
                  (c === category
                    ? "border-violet-600 bg-violet-600 text-white"
                    : "border-slate-200 bg-white text-slate-500")
                }
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <Status loading={loading} error={error} empty={!filtered.length} />
        {!loading && !error && (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.slice((page - 1) * 9, page * 9).map((x, i) => (
              <Reveal key={x._id}>
                <Link
                  to={(quiz ? "/play/" : "/roadmap/") + x._id}
                  className={panel + " min-w-0 w-full group flex h-full flex-col transition hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg p-2.5 sm:p-6"}
                >
                  <div className="mb-3 flex min-w-0 items-start justify-between gap-1 sm:mb-6">
                    <span
                      className={
                        "rounded-xl p-2 sm:rounded-2xl sm:p-4 " +
                        (i % 3 === 0
                          ? "bg-orange-50 text-orange-500"
                          : i % 3 === 1
                            ? "bg-violet-50 text-violet-600"
                            : "bg-blue-50 text-blue-600")
                      }
                    >
                      <Icon size={20} className="sm:h-7 sm:w-7" />
                    </span>
                    <span className="min-w-0 max-w-[65%] break-words rounded-full bg-slate-50 px-1.5 py-1 text-[8px] font-bold uppercase leading-tight text-slate-500 sm:px-3 sm:text-[10px]">
                      {x.category || "Learning"}
                    </span>
                  </div>
                  <h2 className="min-w-0 break-words text-xs font-bold text-slate-950 sm:text-xl">
                    {x.title ||
                      x.nodes?.[0]?.title ||
                      x.category ||
                      "Learning roadmap"}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-[11px] leading-5 text-slate-500 sm:mt-3 sm:text-sm sm:leading-6">
                    {x.description ||
                      (quiz
                        ? "Practice your knowledge and review the correct answers."
                        : "A structured path to build your understanding, one skill at a time.")}
                  </p>
                  <div className="mt-3 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-[9px] text-slate-500 sm:mt-5 sm:gap-4 sm:text-xs">
                    <span className="flex items-center gap-1">
                      <Layers size={12} className="shrink-0 sm:h-[14px] sm:w-[14px]" />
                      {(quiz ? x.questions : x.nodes)?.length || 0}{" "}
                      {quiz ? "questions" : "steps"}
                    </span>
                    {quiz ? (
                      <span className="flex items-center gap-1">
                        <Clock3 size={14} />
                        30 minutes
                      </span>
                    ) : (
                      x.level && <span>{x.level}</span>
                    )}
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-1 border-t border-slate-100 pt-2.5 text-[10px] font-bold text-violet-600 sm:mt-7 sm:pt-4 sm:text-sm">
                    {quiz ? "Start quiz" : "Explore roadmap"}
                    <ArrowRight
                      size={14}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
        {count > 1 && (
          <nav
            aria-label="Pagination"
            className="mt-8 flex flex-wrap justify-center gap-2"
          >
            {Array.from({ length: count }, (_, i) => (
              <button
                key={i}
                aria-current={page === i + 1 ? "page" : undefined}
                onClick={() => setPage(i + 1)}
                className={
                  "rounded-lg px-4 py-2 text-sm " +
                  (page === i + 1 ? "bg-violet-600 text-white" : "bg-slate-100")
                }
              >
                {i + 1}
              </button>
            ))}
          </nav>
        )}
        <section className="mt-12 overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_16px_45px_-32px_rgba(30,41,59,.35)]">
          <div className="grid lg:grid-cols-[.72fr_1.28fr]">
            <div className="bg-slate-950 p-6 text-white sm:p-8"><span className="text-[10px] font-bold uppercase tracking-[.17em] text-orange-300">{quiz ? "Make the review count" : "Build a sustainable routine"}</span><h2 className="mt-3 text-2xl font-extrabold tracking-tight">{quiz ? "The useful part starts after the score." : "Progress comes from returning to the ideas."}</h2><p className="mt-4 text-sm leading-7 text-slate-300">{quiz ? "A correct answer can still be a guess. Explain the reasoning to yourself, and revisit any topic that felt uncertain." : "You do not need to finish every topic in one sitting. A steady loop of learning, trying and reviewing helps you remember more."}</p><p className="mt-4 border-t border-white/10 pt-4 text-xs leading-6 text-slate-400">{quiz ? "Keep a short list of concepts to revisit instead of repeating questions until the choices feel familiar." : "Use completed steps as a record of what you have covered, then let practice reveal where more time is useful."}</p></div>
            <div className="grid gap-4 p-6 sm:grid-cols-2 sm:p-8">{quiz ? <><article className="rounded-2xl bg-violet-50/70 p-5"><h3 className="font-bold text-slate-900">When an answer is incorrect</h3><p className="mt-2 text-sm leading-6 text-slate-600">Name the misconception, find a clear explanation, then make a new example that would distinguish the right idea from the tempting wrong one.</p></article><article className="rounded-2xl bg-orange-50/70 p-5"><h3 className="font-bold text-slate-900">When an answer is correct</h3><p className="mt-2 text-sm leading-6 text-slate-600">Check whether you knew why it was correct. If you relied on elimination or a guess, mark that concept for another review.</p></article></> : <><article className="rounded-2xl bg-violet-50/70 p-5"><h3 className="font-bold text-slate-900">Revisit prerequisites</h3><p className="mt-2 text-sm leading-6 text-slate-600">If a step feels opaque, identify the smaller concept it assumes. Briefly review that foundation before pushing ahead.</p></article><article className="rounded-2xl bg-orange-50/70 p-5"><h3 className="font-bold text-slate-900">Keep evidence of learning</h3><p className="mt-2 text-sm leading-6 text-slate-600">Save a code example, diagram or explanation for each milestone. These concrete notes make later revision faster and more specific.</p></article></>}</div>
          </div>
        </section>
        <section className="mt-6 rounded-[28px] border border-violet-100 bg-gradient-to-r from-violet-50 via-white to-orange-50 p-6 sm:p-8">
          {quiz ? <div className="grid gap-6 lg:grid-cols-[.7fr_1.3fr] lg:items-center"><div><span className="text-[10px] font-bold uppercase tracking-[.16em] text-violet-700">A quick answer debrief</span><h2 className="mt-3 text-xl font-extrabold tracking-tight text-slate-950">Sort questions into three useful groups.</h2><p className="mt-3 text-sm leading-7 text-slate-600">A score alone cannot show whether an answer was certain or lucky. A short debrief makes the next study session more focused.</p></div><div className="grid gap-3 sm:grid-cols-3">{[["Knew it","Explain why the correct answer fits, in one sentence."],["Guessed it","Review the clue or concept that would have made the choice clear."],["Need to learn it","Find the underlying idea in your notes and make a fresh example."]].map(([title,text],i)=><article key={title} className="rounded-2xl border border-white bg-white/85 p-4 shadow-sm"><span className={"text-[9px] font-extrabold uppercase tracking-wider " + ["text-emerald-700","text-orange-700","text-violet-700"][i]}>{String(i+1).padStart(2,"0")} / REVIEW</span><h3 className="mt-2 text-sm font-bold text-slate-900">{title}</h3><p className="mt-2 text-xs leading-5 text-slate-600">{text}</p></article>)}</div></div> : <div className="grid gap-6 lg:grid-cols-[.7fr_1.3fr] lg:items-center"><div><span className="text-[10px] font-bold uppercase tracking-[.16em] text-violet-700">A manageable weekly rhythm</span><h2 className="mt-3 text-xl font-extrabold tracking-tight text-slate-950">Turn roadmap steps into learning sessions.</h2><p className="mt-3 text-sm leading-7 text-slate-600">A roadmap is easier to use when a milestone has a small, visible outcome. Adjust the pace to your schedule and leave room to revisit difficult foundations.</p></div><div className="grid gap-3 sm:grid-cols-3">{[["Session 1 · Learn","Read the first unfamiliar concept and write down the question it answers."],["Session 2 · Practise","Make a short example that uses the concept. Keep the input and expected result beside it."],["Session 3 · Connect","Combine it with an earlier skill, review what was confusing and choose your next milestone."]].map(([title,text],i)=><article key={title} className="rounded-2xl border border-white bg-white/85 p-4 shadow-sm"><span className="text-[9px] font-extrabold uppercase tracking-wider text-orange-600">WEEKLY CHECKPOINT 0{i+1}</span><h3 className="mt-2 text-sm font-bold text-slate-900">{title}</h3><p className="mt-2 text-xs leading-5 text-slate-600">{text}</p></article>)}</div></div>}
        </section>
        <section className="mt-6 overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_16px_45px_-32px_rgba(30,41,59,.35)]">
          {quiz ? (
            <div className="grid min-w-0 gap-6 p-5 sm:p-7 lg:grid-cols-[.8fr_1.2fr] lg:gap-8 lg:p-9">
              <div>
                <span className="inline-flex rounded-full bg-orange-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.15em] text-orange-700">A closer look at each question</span>
                <h2 className="mt-3 text-xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-2xl">Reason through the choices, not just the score.</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">When a question feels difficult, turn it into a small reasoning exercise. Identify what it is asking, note any condition or exception, and eliminate choices only when you can explain why they do not fit.</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">For code questions, trace the values and execution order on paper before selecting an output. If two answers seem plausible, find the exact rule that distinguishes them and verify it with a fresh example.</p>
              </div>
              <div className="grid min-w-0 gap-3 sm:grid-cols-2">
                {[["Read the task", "Underline the action or result the question asks for. Separate the facts given from assumptions you are adding."], ["Check every condition", "Look for words such as only, always, except or before. A small condition can change which choice is correct."], ["Explain the distractor", "For each tempting wrong answer, state the mistaken rule or missed condition that makes it look attractive."], ["Save the learning", "Record the concept behind uncertainty and write one new example that would test the same idea differently."]].map(([title, text], index) => (
                  <article key={title} className="min-w-0 rounded-2xl border border-slate-100 bg-gradient-to-br from-slate-50 to-white p-4 sm:p-5">
                    <span className="text-[10px] font-extrabold tracking-wider text-violet-600">STEP 0{index + 1}</span>
                    <h3 className="mt-2 text-sm font-bold leading-snug text-slate-900">{title}</h3>
                    <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-5 sm:p-7 lg:p-9">
              <div className="grid gap-5 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
                <div>
                  <span className="inline-flex rounded-full bg-violet-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.15em] text-violet-700">Work with milestones</span>
                  <h2 className="mt-3 text-xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-2xl">Use a roadmap as a map, not a race.</h2>
                </div>
                <p className="text-sm leading-7 text-slate-600">Roadmap topics often depend on earlier ideas. Move forward when you can use a step in a small example, but pause when a later topic exposes a gap. Returning to a prerequisite is a useful part of following the path.</p>
              </div>
              <div className="mt-6 grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[["Find dependencies", "Before starting a step, note the concepts it assumes. Review only the prerequisite that is blocking you instead of restarting the whole path."], ["Define evidence", "Decide what you will be able to explain, build or solve when the step is familiar. A concrete result makes progress easier to judge."], ["Revisit with context", "When you reach a related topic, return to an earlier step and connect the ideas. Explain what the new topic adds and where the earlier one still applies."]].map(([title, text]) => (
                  <article key={title} className="min-w-0 rounded-2xl border border-slate-100 bg-gradient-to-br from-violet-50/70 to-white p-4 sm:p-5">
                    <h3 className="text-sm font-bold leading-snug text-slate-900 sm:text-base">{title}</h3>
                    <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">{text}</p>
                  </article>
                ))}
              </div>
              <p className="mt-5 rounded-2xl border border-violet-100 bg-violet-50/60 p-4 text-xs leading-6 text-slate-600 sm:text-sm">A milestone is meaningful when you can use its idea and describe what you still need to practise. The pace is yours; the evidence of understanding is more useful than simply reaching the last step.</p>
            </div>
          )}
        </section>
        {quiz && (
          <section className="mt-6 overflow-hidden rounded-[28px] border border-violet-100 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950 p-5 text-white shadow-xl shadow-violet-950/10 sm:p-8 lg:p-10" aria-labelledby="quiz-code-tracing-guide">
            <div className="grid min-w-0 gap-6 lg:grid-cols-[.8fr_1.2fr] lg:items-end lg:gap-10">
              <div>
                <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.15em] text-orange-200">A worked code-tracing method</span>
                <h2 id="quiz-code-tracing-guide" className="mt-4 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">Slow the code down before choosing an output.</h2>
                <p className="mt-4 text-sm leading-7 text-slate-300">Output questions reward careful tracing more than quick pattern matching. Track what each operation receives and returns, and keep the original input separate from any new value created by a transformation.</p>
              </div>
              <div className="min-w-0 rounded-2xl border border-white/10 bg-slate-950/50 p-4 sm:p-5">
                <p className="mb-3 text-xs font-semibold text-violet-200">Predict the result before reading the explanation</p>
                <pre className="max-w-full overflow-x-auto rounded-xl bg-black/30 p-3 text-[11px] leading-6 text-slate-100 sm:p-4 sm:text-xs"><code>{`const scores = [3, 6, 8, 10];
const selected = scores
  .filter((score) => score >= 6)
  .map((score) => score / 2);

console.log(selected); // ?`}</code></pre>
                <p className="mt-3 text-xs leading-6 text-slate-300 sm:text-sm">First, <code>filter</code> keeps <code>6</code>, <code>8</code> and <code>10</code>. Then <code>map</code> divides each kept value by two, so the output is <code>[3, 4, 5]</code>. Neither operation changes the original <code>scores</code> array.</p>
              </div>
            </div>
            <div className="mt-5 grid min-w-0 gap-3 sm:grid-cols-3">
              {[["1 · Trace", "Write down the array after each operation. Do not skip directly from the first line to the final output."], ["2 · Check the boundary", "Change the condition from >= 6 to > 6. The value 6 is now excluded, so the output becomes [4, 5]."], ["3 · Test an edge case", "Try an empty input. Filtering and mapping it still returns an empty array; this helps confirm the code handles that case." ]].map(([title, text]) => (
                <article key={title} className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.07] p-4 sm:p-5">
                  <h3 className="text-sm font-bold leading-snug text-white sm:text-base">{title}</h3>
                  <p className="mt-2 text-xs leading-6 text-slate-300 sm:text-sm">{text}</p>
                </article>
              ))}
            </div>
            <div className="mt-5 grid min-w-0 gap-4 md:grid-cols-2">
              <article className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 sm:p-5">
                <h3 className="text-sm font-bold text-white sm:text-base">Keep a small uncertainty log</h3>
                <p className="mt-2 text-xs leading-6 text-slate-300 sm:text-sm">For a question that took effort, note the concept, the point where your reasoning became uncertain, and the rule that resolved it. Add a different example and solve it later without looking at the explanation. This turns a missed or guessed answer into a specific practice target.</p>
              </article>
              <article className="rounded-2xl border border-white/10 bg-white/[0.07] p-4 sm:p-5">
                <h3 className="text-sm font-bold text-white sm:text-base">Know when you are ready to move on</h3>
                <p className="mt-2 text-xs leading-6 text-slate-300 sm:text-sm">You do not need to answer every question immediately. A useful checkpoint is being able to explain the relevant rule, apply it to a new example, and recognize a case where it would not apply. If one part is missing, revisit that concept and try a fresh problem.</p>
              </article>
            </div>
          </section>
        )}
        {quiz && (
          <>
            <section className="mt-6 rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm sm:p-8" aria-labelledby="quiz-how-to">
              <span className="text-[10px] font-bold uppercase tracking-[.16em] text-violet-700">A repeatable practice routine</span>
              <h2 id="quiz-how-to" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">How to Get the Most Out of Practice Quizzes</h2>
              <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  ["Select a programming topic", "Choose one of the available quiz categories or a topic that fits what you are studying now."],
                  ["Read each question carefully", "Notice what the question asks and any conditions that affect the answer."],
                  ["Think before selecting", "Trace the logic or recall the relevant concept before choosing an option."],
                  ["Review your results", "After completing a quiz, take time to reflect on the answers and your reasoning."],
                  ["Identify incorrect answers", "Look for the specific concept or assumption that led you off track."],
                  ["Revisit difficult concepts", "Use notes, documentation or a clear explanation to rebuild the missing understanding."],
                  ["Practise a similar problem", "Try another question or write a small code example to check that the concept now makes sense."],
                ].map(([title, copy], index) => (
                  <li key={title} className="min-w-0 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                    <span className="text-[10px] font-extrabold tracking-wider text-orange-600">STEP {String(index + 1).padStart(2, "0")}</span>
                    <h3 className="mt-1.5 text-sm font-bold text-slate-900">{title}</h3>
                    <p className="mt-1.5 text-xs leading-6 text-slate-600 sm:text-sm">{copy}</p>
                  </li>
                ))}
              </ol>
            </section>
            <section className="mt-6 rounded-[28px] border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-orange-50 p-5 sm:p-8" aria-labelledby="quiz-benefits">
              <span className="text-[10px] font-bold uppercase tracking-[.16em] text-violet-700">Learning through retrieval and reasoning</span>
              <h2 id="quiz-benefits" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">Why Programming Quizzes Are Useful</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  ["Reinforce fundamentals", "Returning to core ideas such as variables, control flow and data structures helps you practise recalling how they work."],
                  ["Clarify technical concepts", "Questions ask you to apply ideas, which can expose the difference between recognizing a term and understanding its behavior."],
                  ["Find knowledge gaps", "Uncertain answers can point to a topic that deserves another explanation or more hands-on practice."],
                  ["Develop logical thinking", "Working through conditions, inputs and possible outcomes encourages careful step-by-step reasoning."],
                  ["Support interview preparation", "Concept questions can help you review fundamentals that may arise in technical interviews; pair them with coding and explanation practice."],
                  ["Make revision active", "Retrieving an idea from memory provides a focused way to revisit material between reading and practical work."],
                ].map(([title, copy]) => (
                  <article key={title} className="min-w-0 rounded-2xl border border-white bg-white/90 p-4 shadow-sm">
                    <h3 className="text-sm font-bold text-slate-900">{title}</h3>
                    <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">{copy}</p>
                  </article>
                ))}
              </div>
            </section>
            <section className="mt-6 rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm sm:p-8" aria-labelledby="quiz-preparation-tips">
              <span className="text-[10px] font-bold uppercase tracking-[.16em] text-violet-700">A steady approach beats cramming</span>
              <h2 id="quiz-preparation-tips" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">Effective Quiz Preparation Tips</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  ["Build the basics first", "Study the underlying topic before moving to advanced questions so you can reason from understanding."],
                  ["Practise regularly", "Short, repeatable sessions make it easier to revisit ideas than relying on one long cram session."],
                  ["Explain correct answers", "Ask yourself why an answer fits. If you guessed or eliminated choices without understanding, mark the concept to review."],
                  ["Learn from mistakes", "Treat an incorrect choice as a clue: identify the misconception, then check it with an example."],
                  ["Return to hard topics", "Schedule another attempt after reviewing a difficult concept, and notice whether your reasoning has changed."],
                  ["Write and build as well", "Combine quiz questions with coding exercises and small projects so you practise applying ideas in working code."],
                ].map(([title, copy]) => (
                  <article key={title} className="min-w-0 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                    <h3 className="text-sm font-bold text-slate-900">{title}</h3>
                    <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">{copy}</p>
                  </article>
                ))}
              </div>
            </section>
            <section className="mt-6 rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm sm:p-8" aria-labelledby="quiz-faq">
              <span className="text-[10px] font-bold uppercase tracking-[.16em] text-violet-700">Common questions</span>
              <h2 id="quiz-faq" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">Practice Quiz FAQs</h2>
              <div className="mt-5 divide-y divide-slate-100">
                {quizFaqs.map(([question, answer]) => (
                  <details key={question} className="group py-4 first:pt-0 last:pb-0">
                    <summary className="cursor-pointer list-none pr-6 text-sm font-bold text-slate-900 marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500">{question}</summary>
                    <p className="mt-2 max-w-4xl text-sm leading-6 text-slate-600">{answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </>
        )}
        {!quiz && (
          <section className="mt-6 overflow-hidden rounded-[28px] border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-blue-50 p-5 shadow-sm sm:p-8 lg:p-10" aria-labelledby="roadmap-practice-flow">
            <div className="grid gap-5 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
              <div>
                <span className="inline-flex rounded-full border border-violet-100 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.15em] text-violet-700">A roadmap practice diagram</span>
                <h2 id="roadmap-practice-flow" className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-3xl">Turn each roadmap step into something you can do.</h2>
              </div>
              <p className="text-sm leading-7 text-slate-600">A roadmap gives you an order to explore. Practice makes each step usable. Move through the cycle below for one topic at a time, and use your own understanding—not speed—as the signal to continue.</p>
            </div>

            <div className="mt-7 flex min-w-0 flex-col items-stretch gap-3 xl:flex-row xl:items-stretch xl:gap-2" role="list" aria-label="Steps for practicing a roadmap">
              {[["01", "Choose a step", "Read the topic and description. Write one sentence about what you want to understand or be able to do."], ["02", "Check what it needs", "Identify prerequisite ideas. If a term or skill is unfamiliar, review that foundation before pushing ahead."], ["03", "Learn and trace", "Study a concise explanation or example. Predict what it does, then follow the steps and check your understanding."], ["04", "Practise independently", "Close the example and solve a small related task. Change an input or requirement and observe what needs to change."], ["05", "Review and decide", "Explain the idea, check an edge case, and write down any gap. Continue, practise more, or revisit a prerequisite based on what you found."]].map(([number, title, text], index) => (
                <React.Fragment key={number}>
                  <article role="listitem" className="min-w-0 flex-1 rounded-2xl border border-white bg-white/90 p-4 shadow-sm sm:p-5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-violet-100 text-xs font-extrabold text-violet-700">{number}</span>
                    <h3 className="mt-3 text-sm font-bold leading-snug text-slate-900 sm:text-base">{title}</h3>
                    <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">{text}</p>
                  </article>
                  {index < 4 && <div aria-hidden="true" className="flex shrink-0 items-center justify-center text-violet-400"><ArrowRight size={18} className="rotate-90 xl:rotate-0" /></div>}
                </React.Fragment>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-violet-100 bg-white/80 p-4 sm:p-6">
              <div className="grid gap-4 lg:grid-cols-[.7fr_1.3fr] lg:items-center">
                <div>
                  <h3 className="text-base font-extrabold text-slate-950 sm:text-lg">What should you do after a step?</h3>
                  <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">Use the kind of difficulty you encountered to choose a useful next action.</p>
                </div>
                <div className="grid min-w-0 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {[["The idea is unclear", "Return to the prerequisite or find a simpler example."], ["I understand it, but cannot use it", "Try a smaller task without copying the worked example."], ["It works for one case", "Test a boundary or unusual input and inspect the result."], ["I can explain and apply it", "Record the evidence and move to the next related step."]].map(([signal, action], index) => (
                    <article key={signal} className="min-w-0 rounded-xl border border-slate-100 bg-slate-50/80 p-3 sm:p-4">
                      <span className={"text-[9px] font-extrabold uppercase tracking-wider " + ["text-orange-700", "text-violet-700", "text-blue-700", "text-emerald-700"][index]}>CHECK {index + 1}</span>
                      <h4 className="mt-2 text-xs font-bold leading-snug text-slate-900 sm:text-sm">{signal}</h4>
                      <p className="mt-1.5 text-xs leading-5 text-slate-600">{action}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-5 border-t border-violet-100 pt-4 text-xs leading-6 text-slate-500 sm:text-sm">A practical milestone record can be brief: the concept, a small example you completed, one edge case you checked, and the next question you have. It gives you a concrete starting point when you return to the roadmap.</p>
          </section>
        )}
        {!quiz && (
          <>
            <section className="mt-6 rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm sm:p-8" aria-labelledby="exam-roadmap-process">
              <span className="text-[10px] font-bold uppercase tracking-[.16em] text-violet-700">A practical preparation process</span>
              <h2 id="exam-roadmap-process" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">How to Prepare Using an Exam Roadmap</h2>
              <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  ["Check eligibility", "Read the current official notification to understand the stated requirements for your chosen examination."],
                  ["Study the syllabus", "Use the official syllabus as your checklist; do not assume a roadmap replaces it."],
                  ["Break it into topics", "Group related syllabus points into smaller units that fit individual study sessions."],
                  ["Plan a realistic week", "Set daily blocks around your available time and include practice, review and catch-up space."],
                  ["Choose reliable material", "Use clear, trustworthy resources that match the syllabus and help you understand concepts."],
                  ["Practise past questions", "Where official or reliable previous-year papers are available, use them to practise format and application."],
                  ["Use mock tests thoughtfully", "Review mistakes and uncertain answers after each test; let the patterns guide your next study sessions."],
                  ["Revise on a schedule", "Return to important topics at intervals and practise recalling key ideas without notes."],
                  ["Track and adjust", "Record completed topics and difficult areas, then update your plan based on progress and remaining time."],
                ].map(([title, copy], index) => (
                  <li key={title} className="min-w-0 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                    <span className="text-[10px] font-extrabold tracking-wider text-orange-600">STEP {String(index + 1).padStart(2, "0")}</span>
                    <h3 className="mt-1.5 text-sm font-bold text-slate-900">{title}</h3>
                    <p className="mt-1.5 text-xs leading-6 text-slate-600 sm:text-sm">{copy}</p>
                  </li>
                ))}
              </ol>
            </section>
            <section className="mt-6 rounded-[28px] border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-orange-50 p-5 sm:p-8" aria-labelledby="exam-strategy">
              <span className="text-[10px] font-bold uppercase tracking-[.16em] text-violet-700">Study strategies</span>
              <h2 id="exam-strategy" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">Make each study session count</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  ["Manage time", "Decide the task before a session begins and work in focused blocks with short breaks. Review your plan weekly so it fits your real schedule."],
                  ["Balance subjects", "Rotate subjects across the week and give extra attention to topics that need it, while keeping previously studied material active."],
                  ["Revise actively", "Close your notes and recall the main ideas, explain them in your own words, then check what you missed. Spaced review helps reveal what has stuck."],
                  ["Practise under conditions", "Use practice tests to work on pacing and question selection. Afterward, review reasoning and errors instead of focusing only on a score."],
                  ["Use past papers as practice", "Attempt available papers, compare your approach with the question requirements and note recurring skill gaps. Past questions are useful practice, not a promise of future content."],
                  ["Untangle difficult topics", "Split a hard topic into prerequisites and smaller questions. Find one clear explanation, work through an example, then try a fresh problem without copying."],
                ].map(([title, copy]) => (
                  <article key={title} className="min-w-0 rounded-2xl border border-white bg-white/90 p-4 shadow-sm">
                    <h3 className="text-sm font-bold text-slate-900">{title}</h3>
                    <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">{copy}</p>
                  </article>
                ))}
              </div>
              <p className="mt-4 rounded-2xl border border-orange-100 bg-orange-50/70 p-4 text-xs leading-6 text-slate-700 sm:text-sm"><strong>Protect consistency:</strong> A modest repeatable routine is more useful than an ambitious plan that is difficult to sustain. Set a minimum study block for busy days and restart with the next planned session if you miss one.</p>
            </section>
            <aside className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6" aria-labelledby="official-exam-information">
              <h2 id="official-exam-information" className="text-lg font-extrabold text-slate-950">Check official exam information</h2>
              <p className="mt-2 text-sm leading-6 text-slate-700">Examination patterns, eligibility conditions, application dates and syllabus details can change. Before making decisions or submitting an application, verify the latest information in notifications and updates published by the official examination authority. This page offers general study guidance and does not establish exam-specific requirements.</p>
            </aside>
            <section className="mt-6 rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm sm:p-8" aria-labelledby="exam-roadmap-faq">
              <span className="text-[10px] font-bold uppercase tracking-[.16em] text-violet-700">Common questions</span>
              <h2 id="exam-roadmap-faq" className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">Exam preparation FAQs</h2>
              <div className="mt-5 divide-y divide-slate-100">
                {examFaqs.map(([question, answer]) => (
                  <details key={question} className="group py-4 first:pt-0 last:pb-0">
                    <summary className="group flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-slate-900 marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"><span>{question}</span><span aria-hidden="true" className="text-lg font-medium text-violet-600 transition group-open:rotate-45">+</span></summary>
                    <p className="mt-2 max-w-4xl text-sm leading-6 text-slate-600">{answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </>
        )}
      </section>
    </Layout>
  );
}
