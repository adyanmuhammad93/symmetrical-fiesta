"use client";
import React from "react";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { getOverall, getSectionScores } from "@/lib/testSession";
import { mapScoreToCEFR, nextLevel as nextLevelFn, shouldPromote, type Level, isLevel } from "@/lib/levels";

function TestResultPage() {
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

  const search = useSearchParams();
  const currentLevel: Level = (isLevel(search.get("level")) ? (search.get("level") as Level) : "A0");
  const overall = getOverall(currentLevel);
  const scores = getSectionScores(currentLevel);
  const levelLabel = mapScoreToCEFR(overall);
  const next = nextLevelFn(currentLevel);
  const canContinue = !!next; // temporarily always allow continue to next level

  return (
    <main
      className="
        relative h-dvh w-full overflow-hidden
        bg-[url('/bg-pattern-light.svg')] dark:bg-[url('/bg-pattern-dark.svg')]
        bg-[length:1040px] md:bg-[length:1200px] bg-repeat
        flex flex-col items-center justify-center
      "
    >
      <section className="w-full max-w-5xl h-full px-4 md:px-8 flex flex-col items-center justify-center">
        <div
          className="
            mx-auto max-w-[794px]
            rounded-[28px] md:rounded-[36px]
            bg-white dark:bg-[#1C1D1E]
            ring-1 ring-black/5 dark:ring-white/5
            p-6 md:p-10
            text-center
            max-h-[calc(100dvh-96px)]
          "
        >
          <div className="mx-auto mt-[6.28px] mb-6 flex h-[88px] w-[88px] items-center justify-center">
            <img src="/icon-confeti.png" alt="Congratulations" className="h-[76px] w-[76px]" />
          </div>

          <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">Congratulations!</h1>

          <div className="mt-4 space-y-2 text-gray-700 dark:text-[#FFFFFF] text-sm md:text-base">
            <p>
              Level tested: <span className="font-semibold">{currentLevel}</span>
            </p>
            <p>
              Your score: <span className="font-semibold">{overall}%</span>
            </p>
            <p>
              You are an <span className="font-bold">{levelLabel}</span> English user.
            </p>
          </div>

          <div className="mt-6 flex flex-col items-center gap-3">
            <Link href={`/placement-test/result/summary?level=${currentLevel}`}>
              <Button variant="secondary">View Result Summary</Button>
            </Link>
            {canContinue && next ? (
              <Link href={`/placement-test/start?level=${next}`}>
                <Button variant="primary">
                  <span className="mr-1">Start to the next test {next}</span>
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            ) : null}
            <Link className="text-[#F58A28] font-semibold" href="/">
              Finish test
            </Link>
          </div>
        </div>

        <p className="text-center text-[14px]/[20px] text-[#20293A] dark:text-[#FFFFFF] mt-4">&copy; EZClass. All rights reserved.</p>
      </section>

    </main>
  );
}

export default function TestResultPageWrapper() {
  return (
    <React.Suspense fallback={null}>
      <TestResultPage />
    </React.Suspense>
  );
}
