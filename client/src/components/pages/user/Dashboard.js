import React from "react";
import { Link } from "react-router-dom";
import Layout from "../../Layout/Layout";
import { useAuth } from "../../context/auth";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Compass,
  Code2,
  FolderCode,
  Layers3,
  Route,
  ShoppingBag,
  Youtube,
} from "lucide-react";

const learningTools = [
  {
    title: "Programming Notes",
    description: "Explore programming notes and study materials.",
    to: "/notes",
    icon: BookOpen,
    iconStyle: "bg-violet-50 text-violet-700",
  },
  {
    title: "Learning Hub",
    description: "Discover useful tutorials and learning resources.",
    to: "/learning-hub",
    icon: Youtube,
    iconStyle: "bg-red-50 text-red-600",
  },
  {
    title: "Coding Practice",
    description: "Improve coding skills with programming challenges.",
    to: "/coding-practice",
    icon: Code2,
    iconStyle: "bg-emerald-50 text-emerald-700",
  },
  {
    title: "Practice Quiz",
    description: "Test your knowledge with interactive quizzes.",
    to: "/practice-quiz",
    icon: Brain,
    iconStyle: "bg-blue-50 text-blue-700",
  },
  {
    title: "Exam Roadmap",
    description: "Explore structured roadmaps for exam preparation.",
    to: "/exam-roadmap",
    icon: Route,
    iconStyle: "bg-orange-50 text-orange-700",
  },
  {
    title: "Browse Categories",
    description: "Discover learning topics across categories.",
    to: "/categories",
    icon: Layers3,
    iconStyle: "bg-indigo-50 text-indigo-700",
  },
  {
    title: "Website Source Code",
    description: "Explore ready-made website projects and code.",
    to: "/service",
    icon: FolderCode,
    iconStyle: "bg-pink-50 text-pink-700",
  },
  {
    title: "Learning Resources",
    description: "Access resources to support your learning.",
    to: "/about",
    icon: Compass,
    iconStyle: "bg-cyan-50 text-cyan-700",
  },
];

export default function Dashboard() {
  const [auth] = useAuth();
  const userName = auth.user?.fullName || auth.user?.name;

  return (
    <Layout>
      <main className="min-h-[70vh] bg-gradient-to-b from-violet-50/60 via-white to-white">
        <section className="px-4 pb-8 pt-7 sm:px-8 sm:pb-10 sm:pt-10 lg:px-10">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[26px] border border-violet-100 bg-gradient-to-br from-white via-white to-violet-50/80 p-5 shadow-[0_18px_50px_-38px_rgba(76,29,149,.35)] sm:rounded-[30px] sm:p-8 lg:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-violet-200/35 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 left-1/3 h-56 w-56 rounded-full bg-orange-100/50 blur-3xl" />
            <div className="relative flex min-w-0 flex-col justify-between gap-6 sm:flex-row sm:items-end sm:gap-8">
              <div className="min-w-0 max-w-3xl">
                <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.16em] text-violet-700 shadow-sm sm:text-[10px]">
                  <Compass size={13} /> My Dashboard
                </p>
                <h1 className="break-words text-[30px] font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-[42px]">
                  Welcome Back{userName ? `, ${userName}!` : "!"}
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:mt-4 sm:text-base sm:leading-7">
                  Your learning journey continues here. Explore resources, practice your skills, and keep growing with Codebricket.
                </p>
              </div>

              <div className="flex min-w-0 flex-col gap-3 sm:items-end">
                {auth.user?.email && (
                  <p className="max-w-full break-all text-xs font-medium text-slate-500 sm:text-right">
                    {auth.user.email}
                  </p>
                )}
                <Link
                  to="/sourcecode-order"
                  className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-xl border border-violet-200 bg-white px-4 py-2.5 text-xs font-bold text-violet-700 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 sm:self-auto sm:text-sm"
                >
                  <ShoppingBag size={17} /> My projects <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-8 sm:pb-16 lg:px-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.16em] text-violet-700">Your next step starts here</p>
              <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
                Explore Your Learning Tools
              </h2>
            </div>
            <span className="hidden text-xs font-medium text-slate-500 sm:block">Learn · Practice · Explore · Build · Grow</span>
          </div>

          <div className="grid grid-cols-2 items-stretch gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {learningTools.map(({ title, description, to, icon: Icon, iconStyle }) => (
              <Link
                key={to}
                to={to}
                className="group flex h-full min-h-[150px] min-w-0 flex-col rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-[0_10px_28px_-24px_rgba(30,41,59,.35)] transition duration-200 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 sm:min-h-[168px] sm:rounded-3xl sm:p-5"
              >
                <span className="mb-3 flex items-start justify-between gap-2 sm:mb-4">
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl sm:h-10 sm:w-10 sm:rounded-2xl ${iconStyle}`}>
                    <Icon size={19} className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
                  </span>
                  <ArrowRight size={16} className="mt-1 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-violet-600" />
                </span>
                <h3 className="break-words text-[13px] font-bold leading-tight tracking-tight text-slate-900 sm:text-base">
                  {title}
                </h3>
                <p className="mt-1.5 line-clamp-2 break-words text-[10px] leading-4 text-slate-500 sm:mt-2 sm:text-xs sm:leading-5">
                  {description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
