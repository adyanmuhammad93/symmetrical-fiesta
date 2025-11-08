"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { isLevel, type Level } from "@/lib/levels";

const Pill = () => (
  <div className="w-full rounded-2xl md:rounded-3xl px-4 md:px-6 py-4 bg-[#FFE3BF] border border-black/10">
    <div className="flex items-center justify-center gap-4">
      <img src="/icon-speaking.svg" alt="Speaking" className="h-[33.56px] w-[33.56px]" />
      <div className="text-center">
        <div className="text-[14px]/[20px] text-[#20293A] font-medium">Speaking</div>
        <div className="text-[14px]/[20px] text-[#20293A] font-bold">5 mins</div>
      </div>
    </div>
  </div>
);

function SpeakingStartPage() {
  const search = useSearchParams();
  const level: Level = (isLevel(search.get("level")) ? (search.get("level") as Level) : "A0");
  return (
    <main
      className="
        min-h-screen w-full
        bg-[url('/bg-pattern-light.svg')] dark:bg-[url('/bg-pattern-dark.svg')]
        bg-[length:1040px] md:bg-[length:1200px] bg-repeat
        flex flex-col items-center justify-center
      "
    >
      <section className="w-full max-w-5xl px-4 md:px-8 py-4 md:py-8">
        <div
          className="
            mx-auto max-w-[640px]
            rounded-[28px] md:rounded-[36px]
            bg-white dark:bg-[#1C1D1E]
            ring-1 ring-black/5 dark:ring-white/5
            p-[40px]
            flex flex-col gap-4 md:gap-6
          "
        >
          <div className="text-center space-y-2 md:space-y-3">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Speaking</h1>
            <p className="max-w-2xl mx-auto text-gray-600 dark:text-[#FFFFFF] text-xs md:text-sm">
              You’re about to begin your Speaking Test.
            </p>
          </div>

          <Pill />

          <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-[#FFFFFF] px-[5px] text-xs md:text-sm">
            <li>Ensure your microphone is working properly before starting.</li>
            <li>Once started, you can’t pause or restart the test.</li>
            <li>Each question must be answered within the given time.</li>
            <li>The test can only be taken once. No retries.</li>
            <li>If your internet connection is unstable, your progress might not be saved.</li>
            <li>After submitting your response, you won’t be able to redo it.</li>
            <li>
              Tip: <span className="font-semibold">Speak naturally and clearly — don’t rush your answers.</span>
            </li>
          </ul>

          <div className="flex justify-center">
            <Link href={`/placement-test/speaking/1?level=${level}` as any}>
              <Button variant="primary">Start</Button>
            </Link>
          </div>
        </div>

        <p className="text-center text-[14px]/[20px] text-[#20293A] dark:text-[#FFFFFF] mt-4">&copy; EZClass. All rights reserved.</p>
      </section>
    </main>
  );
}

export default function SpeakingStartPageWrapper() {
  return (
    <React.Suspense fallback={null}>
      <SpeakingStartPage />
    </React.Suspense>
  );
}
