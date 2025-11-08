import React from "react";
import { Monitor, FileText, ClipboardList } from "lucide-react";

const testSteps = [
  { title: "Setup Account", duration: "1 minute" },
  { title: "Grammar, Listening, Reading, Writing, Speaking", duration: "10 - 75 minutes" },
  { title: "Get Instant Results", duration: "5 seconds" },
];

const testSections = [
  { icon: "/grammar.svg", label: "Grammar", duration: "3 ~ 8 mins" },
  { icon: "/reading.svg", label: "Reading", duration: "5 ~ 10 mins" },
  { icon: "/listening-2.svg", label: "Listening", duration: "5 ~ 10 mins" },
  { icon: "/listening.svg", label: "Writing", duration: "5 ~ 10 mins" },
  { icon: "/listening-1.svg", label: "Speaking", duration: "5 ~ 10 mins" },
];

export const HowItWorks = () => {
  return (
    <section
      className="
        flex flex-col md:flex-row w-full items-center justify-center gap-10 md:gap-20 px-6 sm:px-10 md:px-20 py-16 md:py-24
        bg-background
      "
    >
      {/* Left copy */}
      <div className="flex flex-col items-start justify-center gap-10 flex-1">
        <div className="flex flex-col items-start justify-center gap-5 w-full">
          <div className="flex flex-col items-start gap-3 w-full">
            <h2 className="mt-[-1px] font-[number:var(--h2-font-weight)] text-foreground text-[length:var(--h2-font-size)] tracking-[var(--h2-letter-spacing)] leading-[var(--h2-line-height)] font-h2 [font-style:var(--h2-font-style)] text-center md:text-left">
              How the English Placement Test Works
            </h2>
          </div>

          <p className="font-normal text-muted-foreground text-lg md:text-xl leading-[30px] tracking-[0] text-center md:text-left">
            Take your <span className="text-[#ff8d16]">AI-powered</span> English test in a few simple steps. Fast,
            accurate, and personalized to your level.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
          {/* Vertical icon pill to match design */}
          <div
            className="
              flex flex-col items-center justify-between
              h-[240px] w-[48px] rounded-full bg-[#ff8d16] p-3 flex-shrink-0
            "
            aria-hidden
          >
            <Monitor className="h-5 w-5 text-white" />
            <FileText className="h-5 w-5 text-white" />
            <ClipboardList className="h-5 w-5 text-white" />
          </div>


          <div className="inline-flex flex-col items-start justify-center gap-10">
            {testSteps.map((step, index) => (
              <div key={index} className="inline-flex flex-col items-start gap-0.5">
                <div className="mt-[-1px] font-bold text-foreground text-xl tracking-[0] leading-[30px]">
                  {step.title}
                </div>
                <div className="font-normal text-muted-foreground text-sm tracking-[0] leading-5">
                  {step.duration}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right preview image (replaces card) */}
      <div className="relative flex justify-center items-center w-[500px] mt-8 md:mt-0">
        {/* Soft glow behind the image */}
        <div
          aria-hidden
          className="
      absolute inset-0 -z-10 w-full h-full rounded-none
      bg-[radial-gradient(70%_55%_at_50%_55%,rgba(255,161,72,0.45)_0%,rgba(255,141,22,0.22)_40%,transparent_75%)]
      blur-[36px] opacity-90
    "
        />

        {/* Preview image from /public */}
        <img
          src="/how-it-works-image-hd.png"
          alt="EZClass placement test preview"
          width={500}
          className="
      w-[500px] h-auto rounded-[24px]
      border border-[#e5e7eb]
      shadow-[0_10px_40px_rgba(16,24,40,0.16)]
      bg-white
      transition-transform duration-300 hover:scale-[1.02]
    "
          loading="lazy"
          decoding="async"
        />
      </div>

    </section>
  );
};
