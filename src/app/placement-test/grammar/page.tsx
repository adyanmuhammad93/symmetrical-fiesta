import { redirect } from "next/navigation";

export default function GrammarIndex({ searchParams }: { searchParams?: Record<string, string | string[] | undefined> }) {
  const level = typeof searchParams?.level === "string" ? searchParams!.level : "A0";
  redirect(`/placement-test/grammar/1?level=${encodeURIComponent(level)}`);
}
