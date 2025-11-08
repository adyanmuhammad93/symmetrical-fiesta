"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Clock, X } from "lucide-react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { getReadingBank } from "@/lib/questions";
import { finalizeSection, recordAnswer } from "@/lib/testSession";
import { isLevel, type Level } from "@/lib/levels";

type RQuestion = {
  prompt: string;
  options: string[];
};

function FadeSlideIn({ children }: { children: React.ReactNode }) {
  const [show, setShow] = React.useState(false);
  React.useEffect(() => {
    const id = requestAnimationFrame(() => setShow(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <div
      className={
        "transition-all duration-300 ease-out " +
        (show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2")
      }
    >
      {children}
    </div>
  );
}

// Loaded from bank per level

function ReadingQuestionPage() {
  const router = useRouter();
  const params = useParams<{ q: string }>();
  const search = useSearchParams();
  const level: Level = (isLevel(search.get('level')) ? (search.get('level') as Level) : 'A0');
  const bank = getReadingBank(level);
  const PASSAGE = bank.passage;
  const QUESTIONS: any = bank.questions;
  const rawIndex = Math.max(1, Number(params.q || 1));

  // q=1 is the passage intro; questions start from q=2
  const questionIndex = rawIndex - 2; // -1 => intro, 0 => Q1

  const TOTAL_SECONDS = 30;
  const [secondsLeft, setSecondsLeft] = React.useState(TOTAL_SECONDS);
  const [selected, setSelected] = React.useState<string | null>(null);
  const [showExit, setShowExit] = React.useState(false);
  const [deadline, setDeadline] = React.useState<number>(() => Date.now() + TOTAL_SECONDS * 1000);
  const [barPercent, setBarPercent] = React.useState(0);
  const [pausedRemaining, setPausedRemaining] = React.useState<number | null>(null);

  React.useEffect(() => {
    setSecondsLeft(TOTAL_SECONDS);
    setSelected(null);
    setDeadline(Date.now() + TOTAL_SECONDS * 1000);
    setBarPercent(0);
    setPausedRemaining(null);
  }, [rawIndex]);

  React.useEffect(() => {
    if (showExit) return;
    let raf = 0;
    const loop = () => {
      const now = Date.now();
      const remaining = Math.max(0, deadline - now);
      const nextSecondsLeft = Math.ceil(remaining / 1000);
      setSecondsLeft(nextSecondsLeft);
      const pct = ((TOTAL_SECONDS * 1000 - remaining) / (TOTAL_SECONDS * 1000)) * 100;
      setBarPercent(Math.min(100, Math.max(0, pct)));
      if (remaining <= 0) {
        goNext();
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [deadline, showExit]);

  const goNext = () => {
    const next = rawIndex + 1;
    // After intro (1) + questions (QUESTIONS.length), continue to Listening start
    if (rawIndex > 1 && selected) {
      const cur = QUESTIONS[questionIndex] as any;
      const correct = cur && cur.options ? cur.options[cur.answerIndex] === selected : false;
      recordAnswer(level, 'reading', correct);
    }
    if (next <= 1 + QUESTIONS.length) router.replace(`/placement-test/reading/${next}?level=${level}`);
    else {
      finalizeSection(level, 'reading');
      router.replace(`/placement-test/listening?level=${level}`);
    }
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return (
    <main className="min-h-screen w-full bg-[#F9F9F9] flex flex-col items-center justify-center dark:bg-neutral-950">
      <section className="w-full max-w-5xl px-4 md:px-8 dark:[&>p]:text-neutral-300">
        <div className="mx-auto max-w-[944px] rounded-[28px] md:rounded-[36px] bg-white ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10 p-0 overflow-hidden">
          {/* Header + progress */}
          <div className="flex items-center justify-between px-6 md:px-8 pt-4">
            <img src="/icon-ezclass.svg" alt="EZClass" className="h-8 w-8 mb-4" />
            <button
              aria-label="Close"
              className="text-[#8C4A20] p-2"
              onClick={() => {
                setPausedRemaining(Math.max(0, deadline - Date.now()));
                setShowExit(true);
              }}
            >
              <X className="h-8 w-8 mb-4" />
            </button>
          </div>
          <div className="px-6 md:px-8 pb-2">
            <div className="h-2 w-full rounded-full bg-[#FDE7CC] overflow-hidden">
              <div
                className="h-2 w-full origin-left rounded-full bg-[#F58A28] will-change-transform"
                style={{ transform: `scaleX(${barPercent / 100})` }}
              />
            </div>
            <div className="mt-5 flex items-center gap-2 text-[#F58A28] text-sm font-medium justify-start">
              <Clock className="h-4 w-4" />
              <span>
                {mm}:{ss} Time Left
              </span>
            </div>
          </div>

          {/* Body */}
          <div className="px-6 md:px-10 py-6 md:py-8">
            <FadeSlideIn key={rawIndex}>
              {rawIndex === 1 ? (
                <div className="text-center dark:[&>h1]:text-neutral-100 dark:[&>p]:text-gray-300">
                  <h1 className="text-xl md:text-2xl font-bold text-[#20293A]">Reading</h1>
                  <p className="mt-1.5 text-gray-600 text-sm md:text-base">
                    Read the passage carefully and choose the correct answer to each question.
                  </p>

                  <div className="mt-5 md:mt-7 mx-auto max-w-[480px]">
                    <div className="rounded-2xl md:rounded-3xl bg-neutral-100 dark:bg-neutral-950 p-3 md:p-4 ring-1 ring-black/5 dark:ring-white/10">
                      <img
                        src={PASSAGE.image}
                        alt="Reading Passage"
                        className="w-full rounded-xl md:rounded-2xl object-cover aspect-[16/9]"
                      />
                      <p className="mt-3 text-left text-sm md:text-base text-[#20293A] dark:text-neutral-100">
                        {PASSAGE.text}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex justify-center">
                    <Button variant="primary" onClick={goNext}>Continue</Button>
                  </div>
                </div>
              ) : (
                <div className="text-center dark:[&>h1]:text-neutral-100 dark:[&>p]:text-gray-300">
                  <h1 className="text-xl md:text-2xl font-bold text-[#20293A]">
                    Reading - Question {questionIndex + 1}
                  </h1>
                  <p className="mt-1.5 text-gray-600 text-sm md:text-base">
                    Choose the correct answer to each question.
                  </p>

                  <p className="mt-4 md:mt-6 text-lg md:text-xl font-bold text-[#20293A] dark:text-neutral-100">
                    {QUESTIONS[questionIndex].prompt}
                  </p>

                  <div className="mt-4 md:mt-6 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                    {QUESTIONS[questionIndex].options.map((opt: string) => {
                      const isSelected = selected === opt;
                      return (
                        <button
                          key={opt}
                          onClick={() => setSelected(opt)}
                          className={
                            `w-full rounded-[14px] border text-sm md:text-base py-3 md:py-4 transition-colors ` +
                            (isSelected
                              ? "border-[#F58A28] bg-[#FFF5EC] text-[#20293A] dark:bg-neutral-800 dark:text-neutral-100"
                              : "border-[#E4E7EC] bg-white hover:bg-[#FAFAFA] dark:border-neutral-700 dark:bg-neutral-900 dark:hover:bg-neutral-800 dark:text-neutral-100")
                          }
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-6 flex justify-center">
                    <Button variant="primary" disabled={!selected} onClick={goNext}>
                      Submit
                    </Button>
                  </div>
                </div>
              )}
            </FadeSlideIn>
          </div>
        </div>

        <p className="text-center text-[14px]/[20px] text-[#20293A] mt-4">© EZClass. All rights reserved.</p>
      </section>
      {showExit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowExit(false)} />
          <div className="relative z-10 mx-4 w-full max-w-[560px] rounded-2xl bg-white p-6 md:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.12)] ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10">
            <button aria-label="Close dialog" className="absolute right-3 top-3 text-[#8C4A20] p-1" onClick={() => setShowExit(false)}>
              <X className="h-5 w-5" />
            </button>
            <h2 className="text-center text-xl md:text-2xl font-bold text-[#20293A] dark:text-neutral-100">Do you want to exit the test?</h2>
            <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-300">If you leave now, your progress will not be saved.<br />You can restart the test anytime from the beginning.</p>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="h-12 rounded-full border border-[#F58A28] text-[#F58A28] font-semibold hover:bg-[#FFF5EC]" onClick={() => { setDeadline(Date.now() + (pausedRemaining ?? 0)); setShowExit(false); setPausedRemaining(null); }}>Continue Test</button>
              <button className="h-12 rounded-full bg-[#F58A28] text-white font-bold hover:bg-[#F58A28]/90" onClick={() => router.replace('/placement-test')}>Exit</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default function ReadingQuestionPageWrapper() {
  return (
    <React.Suspense fallback={null}>
      <ReadingQuestionPage />
    </React.Suspense>
  );
}
