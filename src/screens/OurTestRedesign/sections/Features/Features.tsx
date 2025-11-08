import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const featureCards = [
  {
    title: "AI-Refined Accuracy",
    description:
      "Our model evaluates your answers across multiple skills and maps them to CEFR bands for precise placement.",
    content: (
      <img
        src="/features-ai-hd.png"
        alt="Question card preview"
        className="w-auto h-auto max-w-full md:w-[345.37px] select-none"
        loading="lazy"
        decoding="async"
      />
    ),
    height: "",
  },
  {
    title: "Instant Feedback",
    description:
      "Get friendly, focused feedback for each section, so you know what to practice next.",
    content: (
      <img
        src="/features-feedback-hd.png"
        alt="Instant feedback UI"
        className="w-auto h-auto max-w-full md:w-[420.42px] md:h-[238.49px] select-none"
        loading="lazy"
        decoding="async"
      />
    ),
    height: "",
  },
  {
    title: "Learn at Your Level",
    description:
      "We place you exactly where you should begin (A0–C1), so you don't waste time on the wrong content.",
    content: (
      <img
        src="/features-level-hd.png"
        alt="Level placement from A0 to C1"
        className="w-auto h-auto max-w-full select-none"
        loading="lazy"
        decoding="async"
      />
    ),
    height: "",
  },
  {
    title: "Trusted Worldwide",
    description:
      "Learners across Europe, Latin America, Africa, and Asia rely on EZClass to start strong.",
    content: (
      <img
        src="/features-worldwide-hd.png"
        alt="Countries and regions where learners use EZClass"
        className="w-auto h-auto max-w-full select-none"
        loading="lazy"
        decoding="async"
      />
    ),
    height: "",
  },
];

export const Features = () => {
  return (
    <section id="features" className="flex flex-col w-full items-center gap-10 px-6 md:px-20 py-16 md:py-24 bg-background transition-colors">
      <header className="flex flex-col items-center gap-5 w-full">
        <div className="flex flex-col items-center gap-3 w-full">
          <p className="font-semibold text-[#fb8c18] text-base text-center leading-6">
            Why Take this English Test
          </p>
          <h2 className="font-bold text-neutral-800 dark:text-neutral-100 text-3xl md:text-4xl text-center tracking-[-0.72px] leading-tight">
            Why Take This English Placement Test?
          </h2>
        </div>
        <p className="font-normal text-[#20293a] dark:text-neutral-300 text-lg md:text-xl text-center leading-[30px] max-w-2xl">
          Find out your real English level and unlock personalized learning designed just for you.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full max-w-[1280px]">
        {featureCards.map((card, index) => (
          <Card
            key={index}
            className={`flex flex-col ${card.height} items-center gap-6 p-8 bg-neutral-50 dark:bg-[#1C1D1E] rounded-[20px] overflow-hidden border border-neutral-200/0 dark:border-white/10 hover:shadow-lg dark:hover:shadow-black/30 transition`}
          >
            <CardContent className="flex flex-col items-start gap-6 w-full p-0">
              <div className="flex flex-col items-start gap-2 w-full">
                <h3 className="font-bold text-gray-900 dark:text-neutral-100 text-2xl leading-[38px]">
                  {card.title}
                </h3>
                <p className="font-normal text-gray-600 dark:text-neutral-300 text-lg leading-7">
                  {card.description}
                </p>
              </div>
            </CardContent>
            {card.content}
          </Card>
        ))}
      </div>
    </section>
  );
};
