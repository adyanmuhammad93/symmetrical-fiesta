"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Clock, X, Volume2 } from "lucide-react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { getListeningBank } from "@/lib/questions";
import { isLevel, type Level } from "@/lib/levels";

type LQuestion = {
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
    <div className={"transition-all duration-300 ease-out " + (show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2")}>{children}</div>
  );
}

let AUDIO_SRC = "/audio/listening-1.mp3";
let TRANSCRIPT = "";
let QUESTIONS: LQuestion[] = [];

function ListeningQuestionPage() {
  const router = useRouter();
  const params = useParams<{ q: string }>();
  const search = useSearchParams();
  const level: Level = (isLevel(search.get('level')) ? (search.get('level') as Level) : 'A0');
  const bank = getListeningBank(level);
  AUDIO_SRC = bank.audio || AUDIO_SRC;
  TRANSCRIPT = bank.transcript || '';
  QUESTIONS = bank.questions as any;
  const rawIndex = Math.max(1, Number(params.q || 1));
  // q=1: audio intro screen; q>=2 are questions
  const questionIndex = rawIndex - 2;

  const TOTAL_SECONDS = 30;
  const [secondsLeft, setSecondsLeft] = React.useState(TOTAL_SECONDS);
  const [selected, setSelected] = React.useState<string | null>(null);
  const [showExit, setShowExit] = React.useState(false);
  const [deadline, setDeadline] = React.useState<number>(() => Date.now() + TOTAL_SECONDS * 1000);
  const [barPercent, setBarPercent] = React.useState(0);
  const [pausedRemaining, setPausedRemaining] = React.useState<number | null>(null);
  const [plays, setPlays] = React.useState(0);
  const [slow, setSlow] = React.useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  React.useEffect(() => {
    setSecondsLeft(TOTAL_SECONDS);
    setSelected(null);
    setDeadline(Date.now() + TOTAL_SECONDS * 1000);
    setBarPercent(0);
    setPausedRemaining(null);
    setPlays(0);
    setSlow(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.playbackRate = 1;
    }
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
    if (next <= 1 + QUESTIONS.length) router.replace(`/placement-test/listening/${next}?level=${level}`);
    else router.replace(`/placement-test/writing?level=${level}`);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  const canPlay = plays < 2;
  const handlePlay = () => {
    if (!canPlay) return;
    const el = audioRef.current;
    if (!el) return;
    try {
      setPlays((p) => p + 1);
      el.currentTime = 0;
      el.playbackRate = slow ? 0.75 : 1;
      el.play();
    } catch {}
  };

  const toggleSpeed = () => {
    const next = !slow;
    setSlow(next);
    const el = audioRef.current;
    if (el) {
      el.playbackRate = next ? 0.75 : 1;
    }
  };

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
              <div className="h-2 w-full origin-left rounded-full bg-[#F58A28] will-change-transform" style={{ transform: `scaleX(${barPercent / 100})` }} />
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
                  <h1 className="text-xl md:text-2xl font-bold text-[#20293A]">Listening</h1>
                  <p className="mt-1.5 text-gray-600 text-sm md:text-base">Listen to the audio carefully</p>

                  <div className="mt-6 flex flex-col items-center gap-3">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={handlePlay}
                        disabled={!canPlay}
                        className={`h-16 w-16 md:h-20 md:w-20 rounded-full flex items-center justify-center bg-[#F58A28] text-white hover:bg-[#F58A28]/90 disabled:opacity-50`}
                        aria-label="Play audio"
                      >
                        <Volume2 className="h-7 w-7 md:h-8 md:w-8" />
                      </button>
                    <button
                      onClick={toggleSpeed}
                      className={`rounded-full flex items-center justify-center bg-[#F58A28] hover:bg-[#F58A28]/90 ${slow ? "ring-2 ring-white/70" : ""}`}
                      aria-label="Toggle slow speed"
                    >
                      <img src="/icon-turtle.svg" alt="Slow" className="h-10 w-10" />
                    </button>
                  </div>
                  <div className="text-[#F58A28] text-sm font-medium">
                      Play Audio  ({Math.min(plays + 1, 2)}/2 plays remaining)
                  </div>
                </div>

                  <audio ref={audioRef} src={AUDIO_SRC} preload="none" className="hidden" />

                  <div className="mt-6 flex justify-center">
                    <Button variant="primary" onClick={goNext}>Continue</Button>
                  </div>
                </div>
              ) : (
                <div className="text-center dark:[&>h1]:text-neutral-100 dark:[&>p]:text-gray-300">
                  <h1 className="text-xl md:text-2xl font-bold text-[#20293A]">Listening - Question {questionIndex + 1}</h1>
                  <p className="mt-1.5 text-gray-600 text-sm md:text-base">Listen to the audio carefully and choose the correct answer.</p>

                  <div className="mt-5 flex items-center justify-center gap-3">
                    <button
                      onClick={handlePlay}
                      disabled={!canPlay}
                      className="h-12 w-12 rounded-full flex items-center justify-center bg-[#F58A28] text-white hover:bg-[#F58A28]/90 disabled:opacity-50"
                      aria-label="Play audio"
                    >
                      <Volume2 className="h-6 w-6" />
                    </button>
                    <button
                      onClick={toggleSpeed}
                      className={`rounded-full flex items-center justify-center bg-[#F58A28] hover:bg-[#F58A28]/90 ${slow ? "ring-2 ring-white/70" : ""}`}
                      aria-label="Toggle slow speed"
                    >
                      <img src="/icon-turtle.svg" alt="Slow" className="h-9 w-9" />
                    </button>
                  </div>

                  <p className="mt-5 md:mt-6 text-lg md:text-xl font-bold text-[#20293A] dark:text-neutral-100">{QUESTIONS[questionIndex].prompt}</p>

                  <div className="mt-4 md:mt-6 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                    {QUESTIONS[questionIndex].options.map((opt) => {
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
                    <Button variant="primary" disabled={!selected} onClick={goNext}>Submit</Button>
                  </div>
                  <audio ref={audioRef} src={AUDIO_SRC} preload="none" className="hidden" />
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

export default function ListeningQuestionPageWrapper() {
  return (
    <React.Suspense fallback={null}>
      <ListeningQuestionPage />
    </React.Suspense>
  );
}
