import React from "react";
import { Button } from "../../../../components/ui/button";

export const CTA = () => {
  return (
    <section
      className="
        relative w-full overflow-hidden
        bg-background text-foreground
      "
    >
      {/* decorative glow removed */}

      <div
        className="
          mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10
          px-6 md:grid-cols-12 md:gap-12 md:px-12
        "
      >
        {/* Left: Copy */}
        <div className="order-2 md:order-1 md:col-span-6 lg:col-span-5">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-3">
                <h2
                  className="
                    font-h1 font-[number:var(--h1-font-weight)]
                    text-[length:var(--h1-font-size)]
                    tracking-[var(--h1-letter-spacing)]
                    leading-[var(--h1-line-height)]
                    [font-style:var(--h1-font-style)]
                    text-neutral-900 dark:text-neutral-50
                  "
                >
                  Interactive Experience
                </h2>
              </div>

              <p
                className="
                  font-text-xl-regular font-[number:var(--text-xl-regular-font-weight)]
                  text-[length:var(--text-xl-regular-font-size)]
                  leading-[var(--text-xl-regular-line-height)]
                  tracking-[var(--text-xl-regular-letter-spacing)]
                  [font-style:var(--text-xl-regular-font-style)]
                  text-neutral-600 dark:text-neutral-300
                "
              >
                Enjoy an interactive, personalized test experience that adapts to you,
                delivering insights and a certificate that reflect your real English level.
              </p>
            </div>

            <div className="pt-2">
              <Button
                className="
                  h-auto w-fit rounded-full px-5 py-4
                  bg-[#ff8d16] text-white border border-[#fb8c18]
                  transition-transform motion-safe:hover:scale-105 hover:bg-[#e67d14]
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
                  focus-visible:ring-[#ff8d16] focus-visible:ring-offset-white
                  dark:focus-visible:ring-offset-[#0B0E14]
                  font-h5 font-[number:var(--h5-font-weight)]
                  text-[length:var(--h5-font-size)]
                  tracking-[var(--h5-letter-spacing)]
                  leading-[var(--h5-line-height)]
                  [font-style:var(--h5-font-style)]
                "
              >
                Start Your Test
              </Button>
            </div>
          </div>
        </div>

        {/* Right: Visual */}
        <div className="order-1 flex items-center justify-center md:order-2 md:col-span-6 md:justify-end md:self-end lg:col-span-7">
          <div className="relative w-full max-w-[520px]">
            {/* subtle outline so the image feels elevated in dark mode */}
            <img
              className="
                h-auto w-full select-none rounded-xl object-contain
              "
              alt="Student using digital device"
              src="/asian-girl-using-digital-tablet-working-with-gadget-shopping-onl.png"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
