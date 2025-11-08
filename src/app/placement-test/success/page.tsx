"use client";
import React from "react";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ProfileSuccessPage() {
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
            <img src="/icon-check-circle.svg" alt="Success" className="h-[76px] w-[76px]" />
          </div>

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Great! Your profile has been created!
          </h1>

          <p className="mt-3 text-sm md:text-base text-gray-600 dark:text-[#FFFFFF]">
            Your profile is ready. Continue the test to discover your English proficiency level.
          </p>

          <div className="mt-6 flex justify-center">
            <Link href="/placement-test/start?level=A0">
              <Button variant="primary">
                <span className="mr-1">Continue</span>
              </Button>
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
