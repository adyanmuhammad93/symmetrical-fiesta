"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { isLevel, type Level } from "@/lib/levels"; 

const Pill = () => (
  <div className="w-full rounded-2xl md:rounded-3xl px-4 md:px-6 py-4 bg-[#FFE3BF] border border-black/10">
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
      {[
        { icon: "/icon-grammar.svg", label: "Grammar", time: "3 ~ 15 mins" },
        { icon: "/icon-reading.svg", label: "Reading", time: "5 ~ 15 mins" },
        { icon: "/icon-listening.svg", label: "Listening", time: "5 ~ 15 mins" },
        { icon: "/icon-writing.svg", label: "Writing", time: "5 ~ 15 mins" },
        { icon: "/icon-speaking.svg", label: "Speaking", time: "5 ~ 15 mins" },
      ].map((item) => (
        <div key={item.label} className="flex flex-col items-center text-center">
          <img src={item.icon} alt="" aria-hidden className="h-[33.56px] w-[33.56px] mb-4" />
          <div className="text-[14px]/[20px] text-[#20293A] font-medium">{item.label}</div>
          <div className="text-[14px]/[20px] text-[#20293A] font-bold">{item.time}</div>
        </div>
      ))}
    </div>
  </div>
);

function StartTestPage() {
  const search = useSearchParams();
  const level: Level = (isLevel(search.get("level")) ? (search.get("level") as Level) : "A0");
  return (
    <main className="min-h-screen w-full bg-[#F9F9F9] flex flex-col items-center justify-center dark:bg-neutral-950">
      <section className="w-full max-w-5xl px-4 md:px-8 py-4 md:py-8">
        <div className="mx-auto max-w-[640px] rounded-[28px] md:rounded-[36px] bg-white ring-1 ring-black/5 p-[40px] flex flex-col gap-4 md:gap-6 dark:bg-neutral-900 dark:ring-white/10">
          <div className="text-center space-y-2 md:space-y-3">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Ok, let's start!</h1>
            <p className="max-w-2xl mx-auto text-gray-600 dark:text-white text-xs md:text-sm">Take note of the following:</p>
          </div>

          <Pill />

          <ul className="list-disc pl-5 space-y-2 text-gray-700 text-xs md:text-sm dark:text-neutral-200">
            <li>The test takes about 20-75 minutes to complete.</li>
            <li>Once started, you cannot pause or restart a section.</li>
            <li>Short breaks are allowed between sections.</li>
            <li>You can only take the test once per email. <span className="font-semibold">No repeats once started.</span></li>
            <li>After submitting any response, you can't go back.</li>
            <li>A stable internet connection is required; progress will not save if disconnected.</li>
          </ul>

          <div className="flex justify-center">
            <Link href={`/placement-test/grammar/1?level=${level}`}>
              <Button variant="primary">Let's Start</Button>
            </Link>
          </div>
        </div>

        <p className="text-center text-[14px]/[20px] text-[#20293A] dark:text-white mt-4">Ac EZClass. All rights reserved.</p>
      </section>
    </main>
  );
}

export default function StartTestPageWrapper() {
  return (
    <React.Suspense fallback={null}>
      <StartTestPage />
    </React.Suspense>
  );
}
