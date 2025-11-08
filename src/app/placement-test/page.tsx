"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const Pill = () => (
  <div
    className="
      w-full rounded-2xl md:rounded-3xl px-4 md:px-6 py-4 md:py-5
      bg-[#FFE3BF] border border-black/10
    "
  >
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
      {[
        { icon: "/icon-grammar.svg", label: "Grammar", time: "3 ~ 15 mins" },
        { icon: "/icon-reading.svg", label: "Reading", time: "5 ~ 15 mins" },
        { icon: "/icon-listening.svg", label: "Listening", time: "5 ~ 15 mins" },
        { icon: "/icon-writing.svg", label: "Writing", time: "5 ~ 15 mins" },
        { icon: "/icon-speaking.svg", label: "Speaking", time: "5 ~ 15 mins" },
      ].map((item) => (
        <div key={item.label} className="flex flex-col items-center text-center">
          <img src={item.icon} alt="" aria-hidden className="h-[33.56px] w-[33.56px] mb-4" />
          <div className="text-[14px]/[20px] text-[#20293A] font-medium mb-1">
            {item.label}
          </div>
          <div className="text-[14px]/[20px] text-[#20293A] font-bold">
            {item.time}
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default function TestPage() {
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
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Welcome to your English
              <br />
              Placement Test!
            </h1>
            <p className="max-w-2xl mx-auto text-gray-600 dark:text-[#FFFFFF] text-xs md:text-sm">
              Discover your true CEFR level and unlock your personalized learning plan.
            </p>
          </div>

          <Pill />

          <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-[#FFFFFF] px-[5px] text-xs md:text-sm">
            <li>The test takes about 20 - 75 minutes to complete.</li>
            <li>Once started, you cannot pause or restart a section.</li>
            <li>Short breaks are allowed between sections.</li>
            <li>
              You can only take the test once per email. <span className="font-semibold">No repeats once started.</span>
            </li>
            <li>After submitting any response, you cannot go back.</li>
            <li>A stable internet connection is required, progress will not save if disconnected.</li>
          </ul>

          <div className="flex justify-center">
            <Link href="/placement-test/profile">
              <Button variant="primary">Continue</Button>
            </Link>
          </div>
        </div>

        <p className="text-center text-[14px]/[20px] text-[#20293A] dark:text-[#FFFFFF] mt-4">
          &copy; EZClass. All rights reserved.
        </p>
      </section>
    </main>
  );
}
