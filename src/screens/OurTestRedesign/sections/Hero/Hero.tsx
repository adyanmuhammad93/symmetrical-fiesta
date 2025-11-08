// Legacy prototype removed: cleaned up old commented code

import React, { useRef } from "react";
import { Button } from "../../../../components/ui/button";

/**
 * Hero section summary:
 * - Centered headline and subtext
 * - Orange pill CTA
 * - Small price note under CTA
 * - Large preview image with subtle glow
 */

export const Hero = () => {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const onStart = () => {
    cardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section
      id="home"
      className="
        relative w-full overflow-hidden min-h-screen
        flex flex-col items-center justify-start
        bg-background
      "
    >
      {/* Background kept clean; glow will be tied to the image card */}

      {/* Header */}
      <div className="relative z-10 flex flex-col items-center gap-5 px-6 pt-24 text-center">
        <h1 className="max-w-[980px] font-extrabold text-foreground text-4xl sm:text-5xl md:text-6xl leading-tight md:whitespace-nowrap">
          Unlock Your Potential with EZclass
        </h1>

        <p className="max-w-[900px] text-neutral-700 dark:text-neutral-300 text-lg leading-7">
          Discover your English level with our quick <span className="text-[#ff8d16]">AI-powered</span> adaptive
          placement test. In about 10–75 minutes, our test analyzes your
          grammar, vocabulary, reading, listening, writing, and speaking to
          reveal your CEFR level, so you know exactly where to start.
        </p>

        <div className="flex flex-col items-center gap-3 mt-8">
          <Button
            onClick={onStart}
            className="
              h-auto inline-flex items-center justify-center gap-2
              px-6 py-4 rounded-full
              bg-[#ff8d16] text-white font-semibold
              border border-[#fb8c18]
              shadow-[0_10px_20px_rgba(255,141,22,0.25)]
              transition-transform duration-150 hover:scale-[1.03] hover:bg-[#e67d14]
              active:scale-[0.99]
              text-[24px]
            "
          >
            Start Your Test
          </Button>

          <p className="text-[13px] italic text-neutral-500 dark:text-neutral-400">
            Instant results and report included
          </p>
        </div>
      </div>

      {/* Preview Card + Glow */}
      <div
        ref={cardRef}
        className="relative z-10 mt-24 mb-0 w-[864px] max-w-full px-4"
      >
        {/* Image card with local glow behind */}
        <div className="relative">
          {/* Orange glow positioned behind the image */}
          <div
            aria-hidden
            className="
              pointer-events-none absolute inset-0 -z-10
              bg-[radial-gradient(circle_at_center,rgba(255,161,72,0.5)_0%,rgba(255,141,22,0.28)_35%,rgba(255,141,22,0.14)_60%,transparent_78%)]
              blur-[32px] transform scale-[1.15] sm:scale-[1.25] md:scale-[1.35]
            "
          />
          <img
            src="/hero-image-svg.svg"
            alt="EZclass placement test preview"
            width={864}
            className="
              w-[864px] max-w-full rounded-t-[36px]
              bg-card
              border
              shadow-[0_10px_40px_rgba(16,24,40,0.16)]
            "
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;

