"use client";
import React from "react";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";

type SkillResult = {
  title: string;
  score: number;
  level: string;
  description: string;
};

const RESULTS: SkillResult[] = [
  {
    title: "Grammar & Vocabulary",
    score: 68,
    level: "B1 (Intermediate)",
    description:
      "You have a good grasp of simple and compound sentence structures. You can use tenses and basic connectors correctly, though complex grammar might still cause small errors.",
  },
  {
    title: "Reading",
    score: 75,
    level: "B2 (Upper-Intermediate)",
    description:
      "You can read and understand texts on common and professional topics. You recognize main ideas, supporting details, and writer opinions.",
  },
  {
    title: "Listening",
    score: 70,
    level: "B1 (Intermediate)",
    description:
      "You understand the general meaning of everyday conversations, interviews, and short talks. Some details in fast speech may still be missed.",
  },
  {
    title: "Writing",
    score: 66,
    level: "B1 (Intermediate)",
    description:
      "You can write connected sentences to describe experiences, events, and opinions. Minor grammatical mistakes don’t affect clarity.",
  },
];

export default function TestResultSummaryPage({ searchParams }: { searchParams?: Record<string, string | string[] | undefined> }) {
  const level = typeof searchParams?.level === "string" ? searchParams!.level : "A0";
  React.useEffect(() => {
    const duration = 1500;
    const end = Date.now() + duration;
    const frame = () => {
      confetti({ particleCount: 4, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);

  const overallLevel = "B1";
  const name = "John";

  return (
    <main
      className="
        min-h-screen w-full
        bg-[url('/bg-pattern-light.svg')] dark:bg-[url('/bg-pattern-dark.svg')]
        bg-[length:1040px] md:bg-[length:1200px] bg-repeat
        flex flex-col items-center
      "
    >
      <section className="w-full max-w-5xl px-4 md:px-8 py-8 md:py-12">
        {/* Header */}
        <div className="flex flex-col items-center gap-4">
          <img src="/logo-hd.png" srcSet="/logo-hd.png 1x, /logo-hd-dark.png 2x" alt="EZClass" className="h-10 md:h-12 dark:hidden" />
          <img src="/logo-hd-dark.png" alt="EZClass" className="h-10 md:h-12 hidden dark:block" />
          <h1 className="text-2xl md:text-3xl font-extrabold text-center text-[#20293A] dark:text-white">
            English Placement Test Results!
          </h1>
        </div>

        {/* Overview cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {/* Left: score summary */}
          <div className="rounded-2xl bg-white dark:bg-[#1C1D1E] ring-1 ring-black/5 dark:ring-white/10 p-6 md:p-8">
            <h2 className="text-xl font-bold text-[#20293A] dark:text-white">Hello, {name}</h2>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
              Your score: <span className="font-semibold">{overallLevel} – Intermediate</span>
            </p>
            <div className="mt-4 flex items-center gap-6">
              <div className="relative h-24 w-24 rounded-full bg-[#FFF5EC] flex items-center justify-center ring-1 ring-[#F58A28]/20">
                <div className="text-2xl font-extrabold text-[#F58A28]">{overallLevel}</div>
              </div>
              <div>
                <div className="text-sm font-semibold text-[#20293A] dark:text-white">Share Your Score</div>
                <div className="mt-2 flex items-center gap-3">
                  {[
                    { src: "/social-fb.svg", alt: "Facebook" },
                    { src: "/social-ig.svg", alt: "Instagram" },
                    { src: "/social-li.svg", alt: "LinkedIn" },
                  ].map((s) => (
                    <img key={s.alt} src={s.src} alt={s.alt} className="h-5 w-5 cursor-pointer" />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: certificate */}
          <div className="rounded-2xl bg-white dark:bg-[#1C1D1E] ring-1 ring-black/5 dark:ring-white/10 p-6 md:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-lg md:text-xl font-bold text-[#20293A] dark:text-white">Your certificate is ready!</h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                Congratulations! Your English Certificate is now ready. You can download your personalized certificate or share your result online.
              </p>
            </div>
            <div className="mt-4">
              <a href={`/placement-test/result/certificate?level=${level}` as any}>
                <Button variant="primary">Download Certificate</Button>
              </a>
            </div>
            <p className="mt-3 text-xs text-gray-600 dark:text-gray-300">
              You’re making strong progress! Keep learning and practicing to continue moving up to the next level.
            </p>
          </div>
        </div>

        {/* Skill results */}
        <div className="mt-6 space-y-4">
          {RESULTS.map((res) => (
            <div key={res.title} className="rounded-2xl bg-white dark:bg-[#1C1D1E] ring-1 ring-black/5 dark:ring-white/10 p-6 md:p-8">
              <div className="flex items-start gap-6">
                <div className="text-3xl font-extrabold text-[#F58A28] w-[56px] text-center">{res.score}</div>
                <div className="flex-1">
                  <div className="font-semibold text-[#20293A] dark:text-white">{res.title} — {res.level}</div>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{res.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Score table */}
        <div className="mt-6 rounded-2xl bg-white dark:bg-[#1C1D1E] ring-1 ring-black/5 dark:ring-white/10 p-6 md:p-8">
          <div className="font-semibold text-[#20293A] dark:text-white">Score Table</div>
          <div className="mt-4 overflow-x-auto">
            <div className="min-w-[580px] grid grid-cols-5 gap-3">
              {[
                { range: "0–20", label: "A0", text: "Starter" },
                { range: "21–35", label: "A1", text: "Beginner" },
                { range: "36–50", label: "A2", text: "Elementary" },
                { range: "51–65", label: "B1", text: "Intermediate", highlight: true },
                { range: "66–80", label: "B2", text: "Upper-Intermediate" },
              ].map((c) => (
                <div
                  key={c.label}
                  className={
                    "rounded-xl p-4 text-center ring-1 ring-black/5 dark:ring-white/10 " +
                    (c.highlight ? "bg-[#FFF5EC] border border-[#F58A28]" : "bg-white dark:bg-transparent")
                  }
                >
                  <div className="text-xs text-gray-600 dark:text-gray-300">{c.range}</div>
                  <div className={"mt-1 text-lg font-bold " + (c.highlight ? "text-[#F58A28]" : "text-[#20293A] dark:text-white")}>{c.label}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-300">{c.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="flex items-center gap-4">
            {[
              "/social-fb.svg",
              "/social-ig.svg",
              "/social-tt.svg",
              "/social-x.svg",
              "/social-li.svg",
              "/social-pt.svg",
            ].map((src, i) => (
              <img key={i} src={src} alt="social" className="h-4 w-4" />
            ))}
          </div>
          <p className="text-center text-[14px]/[20px] text-[#20293A] dark:text-[#FFFFFF]">
            Have a questions? support@ezclass.com
          </p>
          <p className="text-center text-[14px]/[20px] text-[#20293A] dark:text-[#FFFFFF]">&copy; EZClass. All rights reserved.</p>
        </div>
      </section>
    </main>
  );
}
