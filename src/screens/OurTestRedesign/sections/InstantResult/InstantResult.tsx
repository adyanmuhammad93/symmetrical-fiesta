import React from "react";

export const InstantResult = () => {
  return (
    <section className="flex flex-col w-full items-center gap-10 pt-[50px] pb-24 px-6 md:px-20 bg-background">
      <div className="flex flex-col items-center gap-5 w-full max-w-[1440px]">
        <div className="flex-col items-start gap-3 flex w-full">
          <h2 className="w-full font-bold text-foreground text-4xl text-center tracking-[-0.72px] leading-[44px]">
            Learn and Improve
          </h2>
        </div>

        <p className="w-full font-normal text-muted-foreground text-xl text-center leading-[30px] tracking-[0]">
          Instant Results
        </p>
      </div>
      {/* Image replacing the full Card preview */}
      <div className="w-full max-w-[630px] rounded-[20px] overflow-hidden border border-[#97a3b6] dark:border-slate-700 bg-[#f9f9f9] dark:bg-slate-800/50 shadow-sm">
        <img
          src="/instant-hd.png"
          alt="English Placement Test Results"
          className="w-full h-auto object-cover"
        />
      </div>
    </section>
  );
};

