import React from "react";
import { Button } from "../../../../components/ui/button";
import { Separator } from "../../../../components/ui/separator";

type Social = { label: string; href: string; icon: string; size?: number };
const socialLinks: Social[] = [
  { label: "Facebook", href: "#", icon: "/f.svg" },
  { label: "Instagram", href: "#", icon: "/ig.svg", size: 24 },
  { label: "X / Twitter", href: "#", icon: "/x.svg" },
  { label: "LinkedIn", href: "#", icon: "/in.svg" },
  { label: "TikTok", href: "#", icon: "/tt.svg" },
  { label: "YouTube", href: "#", icon: "/yt.svg" },
];

const footerLinks = [
  { text: "Terms & Conditions", href: "#" },
  { text: "Privacy Policy", href: "#" },
  { text: "Refund Policy", href: "#" },
];

export const Footer = () => {
  return (
    <footer className={[
        // Layout
        "flex flex-col w-full items-center gap-16 pt-16 pb-12 px-8 md:px-20",
        // Light mode background is pure white #FFFFFF
        "bg-white text-foreground",
        // Dark mode overrides
        "dark:bg-[#0D0D0D] dark:border-[#1f1f1f]",
      ].join(" ")}>
      <div className="flex flex-col items-start gap-12 w-full max-w-[1280px]">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8 w-full">
          <div className="flex flex-col items-start gap-8 flex-1">
            <div className="flex flex-col w-80 items-start gap-8">
              {/* Footer logo: light/dark variants */}
              <img
                className="w-[139.36px] h-[38px] block dark:hidden"
                alt="EZCLASS"
                src="/logo-hd.png"
              />
              <img
                className="w-[139.36px] h-[38px] hidden dark:block"
                alt="EZCLASS"
                src="/logo-hd-dark.png"
              />

              <p className="self-stretch font-normal text-foreground text-base leading-6 tracking-[0]">
                Transform your English in just 3 months with live classes and a
                proven learning path.
              </p>
            </div>

            <div className="flex items-start gap-8 w-full">
              <Button
                variant="link"
                className={[
                  "h-auto p-0 font-bold text-base tracking-[0] leading-6",
                  // Light accent
                  "text-[#ff8d16] hover:text-[#e67d14]",
                  // Dark accent (sedikit lebih terang saat hover)
                  "dark:text-[#ff8d16] dark:hover:text-[#ffa043]",
                  "transition-colors",
                ].join(" ")}
              >
                Try now
              </Button>
            </div>
          </div>

          <ul className="flex items-center gap-3">
            {socialLinks.map(({ label, href, icon, size = 14 }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#ff8d16] hover:bg-[#e67d14] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#ff8d16] focus:ring-offset-white dark:focus:ring-offset-[#0D0D0D]"
                >
                  <span
                    aria-hidden
                    className="block bg-white dark:bg-[#0D0D0D]"
                    style={{
                      width: size,
                      height: size,
                      WebkitMaskImage: `url(${icon})`,
                      maskImage: `url(${icon})`,
                      WebkitMaskRepeat: "no-repeat",
                      maskRepeat: "no-repeat",
                      WebkitMaskPosition: "center",
                      maskPosition: "center",
                      WebkitMaskSize: "contain",
                      maskSize: "contain",
                    }}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col items-start gap-8 w-full max-w-[1280px]">
        <Separator className="w-full bg-[#e4e7ec] dark:bg-[#1f1f1f]" />

        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 w-full">
          <p className="flex-1 font-normal text-base tracking-[0] leading-6 text-gray-500 dark:text-gray-400">
            © 2025 EZclass. All rights reserved.
          </p>

          {footerLinks.map((link, index) => (
            <Button
              key={index}
              variant="link"
              className={[
                "h-auto p-0 font-normal text-base tracking-[0] leading-6 whitespace-nowrap",
                "text-gray-500 hover:text-gray-700",
                "dark:text-gray-400 dark:hover:text-gray-200",
                "transition-colors",
              ].join(" ")}
            >
              {link.text}
            </Button>
          ))}
        </div>
      </div>
    </footer>
  );
};
