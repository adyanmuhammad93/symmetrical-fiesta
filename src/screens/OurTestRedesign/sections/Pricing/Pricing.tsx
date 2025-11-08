import React, { useState } from "react";

type FeatureProps = { text: string; variant?: "orangeCard" | "whiteCard" };

const FeatureItem = ({ text, variant = "orangeCard" }: FeatureProps) => {
  const isOrange = variant === "orangeCard";
  return (
    <div className="flex flex-row items-center gap-2 w-full">
      <span className="inline-flex h-4 w-4 md:h-5 md:w-5 items-center justify-center rounded-full bg-[#FF8D16]/10 flex-shrink-0">
        <svg
          width="10"
          height="10"
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M10 3L4.5 8.5L2 6"
            stroke="#FF8D16"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <p
        className={[
          "text-[15px] leading-5",
          isOrange ? "text-[#475467] dark:text-white" : "text-[#667085]",
        ].join(" ")}
      >
        {text}
      </p>
    </div>
  );
};

export const Pricing = () => {
  const [selected, setSelected] = useState<"first" | "retake">("first");

  return (
    <section id="pricing" className="flex flex-col w-full items-center gap-10 pt-[50px] pb-24 px-6 md:px-20 bg-background">
      {/* Header */}
      <div className="flex flex-col items-center gap-5 w-full max-w-[1440px]">
        <div className="flex flex-col items-center gap-5 w-full max-w-[1280px]">
          <div className="flex flex-col items-start gap-3 w-full">
            <h2 className="w-full font-bold text-4xl leading-[44px] tracking-[-0.02em] text-center text-foreground dark:text-white">
              Instant Results. Accurate Levels. <span className="text-[#FF8D16]">Powered by AI</span>.
            </h2>
          </div>
          <p className="w-full text-center text-[20px] leading-[30px] text-muted-foreground dark:text-white/70">
            One attempt per user. Includes full evaluation of speaking, listening,
            reading, writing, and grammar.
          </p>
        </div>

        {/* Toggle (visual only) */}
        <div className="flex flex-row items-start gap-3 h-[36px]" role="tablist" aria-label="Pricing options">
          <button
            type="button"
            role="tab"
            aria-selected={selected === "first"}
            aria-pressed={selected === "first"}
            onClick={() => setSelected("first")}
            className={[
              "flex items-center justify-center h-[36px] px-4 rounded-full text-[14px] font-extrabold tracking-[0.83px] transition-colors outline-none",
              selected === "first"
                ? "bg-[#FF8D16] text-white border border-[#FF8D16]"
                : "bg-white text-[#231D4F] border border-[#E4E7EC]",
            ].join(" ")}
          >
            First Time
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={selected === "retake"}
            aria-pressed={selected === "retake"}
            onClick={() => setSelected("retake")}
            className={[
              "flex items-center justify-center h-[36px] px-4 rounded-full text-[14px] font-extrabold tracking-[0.83px] transition-colors outline-none",
              selected === "retake"
                ? "bg-[#FF8D16] text-white border border-[#FF8D16]"
                : "bg-white text-[#231D4F] border border-[#E4E7EC]",
            ].join(" ")}
          >
            Retake (after 3 months)
          </button>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-6 w-full max-w-[664px] mx-auto justify-center items-end">
        {/* Placement Test (Most Popular) */}
        <div className="w-[320px] mx-auto md:mx-0 flex" onClick={() => setSelected("first")}>
          <div
            className={[
              "box-border overflow-hidden rounded-[20px] border border-[#FF8D16] bg-[rgba(251,140,24,0.10)] dark:bg-gradient-to-b dark:from-[#1F1A14] dark:to-[#17130F] flex flex-col w-full cursor-pointer",
              selected === "first" ? "ring-1 ring-[#FF8D16]/70 ring-offset-0" : "",
            ].join(" ")}
          >
            <div className="h-11 w-full bg-[#FF8D16] text-white text-[14px] font-bold flex items-center justify-center select-none">Most Popular</div>
            <div className="flex flex-col gap-5 p-5 pt-6">
              <div className="flex flex-col gap-1">
                <h3 className="text-[24px] leading-[33px] font-bold text-[#231D4F] dark:text-white">
                  Placement Test
                </h3>
                <p className="text-[15px] leading-5 text-[#475467] dark:text-white">1 Test - Full Assessment</p>
              </div>
              <div className="flex items-end gap-1">
                <span className="text-[36px] leading-[46px] font-bold text-[#231D4F] dark:text-white">
                  $12.99
                </span>
                <span className="text-[17px] leading-[23px] text-[#475467] dark:text-white">/total</span>
              </div>
              <button className="h-11 w-full rounded-full border border-[#FB8C18] bg-[#FF8D16] text-white font-bold text-[16px] leading-7 shadow-[0_1px_2px_rgba(16,24,40,0.05)] dark:border-transparent dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
                Take the Test
              </button>
              <div className="h-px w-full bg-[#E4E7EC] dark:bg-white/15" />

              <div className="flex flex-col gap-3">
                <FeatureItem text="Instant EZClass Placement Certificate & Report" />
                <FeatureItem text="Feedback across five key English skills" />
                <FeatureItem text="AI-powered pronunciation & fluency scoring" />
                <FeatureItem text="Start learning at your level" />
                <FeatureItem text="10–70 minute smart adaptive test" />
              </div>
            </div>
          </div>
        </div>

        {/* Retake card */}
        <div className="w-[320px] mx-auto md:mx-0 flex" onClick={() => setSelected("retake")}>
          <div
            className={[
              "box-border flex flex-col gap-[20px] px-[20px] pt-[40px] pb-[20px] rounded-[20px] border bg-white w-full",
              selected === "retake"
                ? "border-[#E4E7EC] ring-1 ring-[#FF8D16]/70"
                : "border-[#E4E7EC]",
            ].join(" ")}
          >
            <div className="flex flex-col gap-5">
              <div className="flex flex-col mb-[4px]">
                <h3 className="text-[24px] leading-1 tracking-normal font-bold text-[#231D4F]">
                  Retake
                </h3>
                <p className="text-[15px] leading-1 tracking-normal  text-[#667085]">
                  For students who’ve already completed the EZClass Placement Test.
                </p>
              </div>
              <div className="flex items-end gap-1">
                <span className="text-[36px] leading-[46px] font-bold text-[#231D4F]">
                  $5.99
                </span>
                <span className="text-[17px] leading-[23px] text-[#475467]">/total</span>
              </div>
              <button
                className={[
                  "h-11 w-full rounded-full font-bold text-[16px] leading-7 shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition-colors",
                  selected === "retake"
                    ? "bg-[#FF8D16] text-white border border-[#FF8D16]"
                    : "border border-[#FB8C18] text-[#FB8C18]",
                ].join(" ")}
              >
                Retake Test
              </button>
            </div>

            <div className="h-px w-full bg-[#E4E7EC]" />

            <div className="flex flex-col gap-3">
              <FeatureItem variant="whiteCard" text="Instant updated Certificate & Report" />
              <FeatureItem variant="whiteCard" text="Re-assess your level after more lessons" />
              <FeatureItem variant="whiteCard" text="Compare progress with your previous results" />
              <FeatureItem variant="whiteCard" text="Download your updated EZClass Certificate instantly" />
            </div>
          </div>
        </div>
      </div>

      {/* Supporting text */}
      <p className="text-[15px] leading-5 text-foreground text-center max-w-[920px] dark:text-white/90">
        Test designed by EZClass academic team, <span className="text-[#FF8D16]">scored by AI</span>. CEFR-aligned, teacher-calibrated for accuracy.
      </p>
    </section>
  );
};

export default Pricing;
