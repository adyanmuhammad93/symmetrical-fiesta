"use client";
import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ProfileSetupPage() {
  const countries = [
    { code: "id", name: "Indonesia" },
    { code: "us", name: "United States" },
    { code: "gb", name: "United Kingdom" },
    { code: "sg", name: "Singapore" },
  ];

  const [country, setCountry] = React.useState<string | undefined>(undefined);

  const flagUrl = (code?: string) =>
    code ? `https://hatscripts.github.io/circle-flags/flags/${code}.svg` : "";

  return (
    <main
      className="
        min-h-screen w-full
        bg-[url('/bg-pattern-light.svg')] dark:bg-[url('/bg-pattern-dark.svg')]
        bg-[length:1040px] md:bg-[length:1200px] bg-repeat
        flex flex-col items-center justify-center
      "
    >
      <section className="w-full max-w-5xl px-4 md:px-8 py-6 md:py-10">
        <div
          className="
            mx-auto max-w-[640px]
            rounded-[28px] md:rounded-[36px]
            bg-white dark:bg-[#1C1D1E]
            ring-1 ring-black/5 dark:ring-white/5
            p-[40px]
          "
        >
          <div className="text-center mb-5">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2.5">
              Set Up Your Test Profile
            </h1>
            <p className="text-sm md:text-base max-w-2xl mx-auto text-gray-600 dark:text-[#FFFFFF] mb-5">
              We'll use this information to personalize your experience and send you your test results.
            </p>
          </div>

          <form>
            <div className="space-y-2 mb-4">
              <label className="text-sm font-semibold text-gray-900 dark:text-white">Name</label>
              <input
                type="text"
                placeholder="Eg. John Doe"
                className="h-11 w-full rounded-[10px] border bg-transparent px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 border-[#D0D5DD] dark:border-[#2F3B4B] focus:ring-[#9EB2C5] dark:focus:ring-[#2F3B4B]"
              />
            </div>

            <div className="space-y-2 mb-4">
              <label className="text-sm font-semibold text-gray-900 dark:text-white">Email</label>
              <input
                type="email"
                placeholder="Eg. johndoe@mail.com"
                className="h-11 w-full rounded-[10px] border bg-transparent px-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 border-[#D0D5DD] dark:border-[#2F3B4B] focus:ring-[#9EB2C5] dark:focus:ring-[#2F3B4B]"
              />
            </div>

            <div className="space-y-2 mb-5">
              <label className="text-sm font-semibold text-gray-900 dark:text-white">Country</label>
              <Select value={country} onValueChange={setCountry}>
                <SelectTrigger className="h-11 rounded-[10px] border-[#D0D5DD] dark:border-[#2F3B4B] focus:ring-[#9EB2C5] dark:focus:ring-[#2F3B4B] pl-4 pr-10 py-0 [&>span]:flex [&>span]:items-center [&>span]:gap-2">
                  <SelectValue placeholder="Select Country" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((c) => (
                    <SelectItem key={c.code} value={c.code}>
                      <span className="inline-flex items-center gap-2">
                        <img
                          src={flagUrl(c.code)}
                          alt=""
                          className="h-5 w-5 rounded-full"
                          loading="lazy"
                          decoding="async"
                        />
                        {c.name}
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <label className="flex items-start gap-3 text-sm text-gray-700 dark:text-[#FFFFFF] mb-5">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 rounded-[6px] border border-[#D0D5DD] dark:border-[#2F3B4B] accent-[#F58A28]"
              />
              <span className="text-[16px]/[24px]">
                I confirm that I've read and understood how my data will be processed in accordance with the
                <Link href="#" className="text-[#F58A28] underline-offset-2 hover:underline ml-1">Privacy Policy</Link>.
              </span>
            </label>

            <div className="flex justify-center">
              <Link href="/placement-test/success">
                <Button variant="primary">Submit</Button>
              </Link>
            </div>
          </form>
        </div>

        <p className="text-center text-[14px]/[22px] text-[#20293A] dark:text-[#FFFFFF] mt-4">
          © EZClass. All rights reserved.
        </p>
      </section>
    </main>
  );
}



