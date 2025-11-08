"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Clock, X } from "lucide-react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { getSpeakingBank } from "@/lib/questions";

function FadeSlideIn({ children }: { children: React.ReactNode }) {
  const [show, setShow] = React.useState(false);
  React.useEffect(() => {
    const id = requestAnimationFrame(() => setShow(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <div className={"transition-all duration-300 ease-out " + (show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2")}>{children}</div>
  );
}

const DEFAULT_PROMPT = "Introduce yourself: say your name, age, and country.";

function SpeakingQuestionPage() {
  const router = useRouter();
  const search = useSearchParams();
  const level = (search.get('level') || 'A0');
  const promptText = (() => {
    try { return (getSpeakingBank as any)(level)?.prompt || DEFAULT_PROMPT; } catch { return DEFAULT_PROMPT; }
  })();
  const params = useParams<{ q: string }>();
  const index = Math.max(1, Number(params.q || 1));

  const TOTAL_SECONDS = 60;
  const [secondsLeft, setSecondsLeft] = React.useState(TOTAL_SECONDS);
  const [deadline, setDeadline] = React.useState<number>(() => Date.now() + TOTAL_SECONDS * 1000);
  const [barPercent, setBarPercent] = React.useState(0);
  const [showExit, setShowExit] = React.useState(false);

  // Recording state
  const [isRecording, setIsRecording] = React.useState(false);
  const [attemptsLeft, setAttemptsLeft] = React.useState(1);
  const [showReview, setShowReview] = React.useState(false);
  const mediaRecorderRef = React.useRef<MediaRecorder | null>(null);
  const streamRef = React.useRef<MediaStream | null>(null);
  const audioChunks = React.useRef<Blob[]>([]);
  const analyserRef = React.useRef<AnalyserNode | null>(null);
  // Use ArrayBuffer-backed Uint8Array to satisfy Web Audio typings
  const dataArrayRef = React.useRef<Uint8Array<ArrayBuffer> | null>(null);
  const rafRef = React.useRef<number>(0);
  const [wave, setWave] = React.useState<number[]>(new Array(25).fill(2));

  React.useEffect(() => {
    setSecondsLeft(TOTAL_SECONDS);
    setDeadline(Date.now() + TOTAL_SECONDS * 1000);
    setBarPercent(0);
    setShowExit(false);
    setShowReview(false);
  }, [index]);

  React.useEffect(() => {
    if (showExit || showReview) return; // pause
    let raf = 0;
    const loop = () => {
      const now = Date.now();
      const remaining = Math.max(0, deadline - now);
      const nextSecondsLeft = Math.ceil(remaining / 1000);
      setSecondsLeft(nextSecondsLeft);
      const pct = ((TOTAL_SECONDS * 1000 - remaining) / (TOTAL_SECONDS * 1000)) * 100;
      setBarPercent(Math.min(100, Math.max(0, pct)));
      if (remaining <= 0) {
        handleSubmit();
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [deadline, showExit, showReview]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const mr = new MediaRecorder(stream);
      mediaRecorderRef.current = mr;
      audioChunks.current = [];
      mr.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunks.current.push(e.data);
      };
      mr.onstop = () => {
        // no-op; audio available in chunks if needed
      };
      mr.start();
      setIsRecording(true);

      // Setup analyser for waveform
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      const bufferLength = analyser.frequencyBinCount;
      // Ensure the underlying buffer is ArrayBuffer (not SharedArrayBuffer)
      const dataArray: Uint8Array<ArrayBuffer> = new Uint8Array(bufferLength) as Uint8Array<ArrayBuffer>;
      src.connect(analyser);
      analyserRef.current = analyser;
      dataArrayRef.current = dataArray;

      const animate = () => {
        if (!analyserRef.current || !dataArrayRef.current) return;
        analyserRef.current.getByteTimeDomainData(dataArrayRef.current);
        const values: number[] = [];
        for (let i = 0; i < 25; i++) {
          const v = dataArrayRef.current[i % dataArrayRef.current.length];
          const h = Math.max(2, Math.min(18, Math.abs(v - 128) / 4));
          values.push(h);
        }
        setWave(values);
        rafRef.current = requestAnimationFrame(animate);
      };
      rafRef.current = requestAnimationFrame(animate);
    } catch (e) {
      console.error(e);
      // If mic not available, still allow UI to proceed
      setIsRecording(true);
    }
  };

  const stopRecording = () => {
    try {
      mediaRecorderRef.current?.stop();
      streamRef.current?.getTracks().forEach((t) => t.stop());
    } catch {}
    setIsRecording(false);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  };

  const handleSubmit = () => {
    stopRecording();
    setShowReview(true);
  };

  const handleContinue = () => {
    router.replace(`/placement-test/result?level=${level}`);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return (
    <main className="min-h-screen w-full bg-[#F9F9F9] flex flex-col items-center justify-center dark:bg-neutral-950">
      <section className="w-full max-w-5xl px-4 md:px-8 dark:[&>p]:text-neutral-300">
        <div className="mx-auto max-w-[944px] rounded-[28px] md:rounded-[36px] bg-white ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10 p-0 overflow-hidden">
          {/* Header + progress */}
          <div className="flex items-center justify-between px-6 md:px-8 pt-4">
            <img src="/icon-ezclass.svg" alt="EZClass" className="h-8 w-8 mb-4" />
            <button
              aria-label="Close"
              className="text-[#8C4A20] p-2"
              onClick={() => setShowExit(true)}
            >
              <X className="h-8 w-8 mb-4" />
            </button>
          </div>
          <div className="px-6 md:px-8 pb-2">
            <div className="h-2 w-full rounded-full bg-[#FDE7CC] overflow-hidden">
              <div className="h-2 w-full origin-left rounded-full bg-[#F58A28] will-change-transform" style={{ transform: `scaleX(${barPercent / 100})` }} />
            </div>
            <div className="mt-5 flex items-center gap-2 text-[#F58A28] text-sm font-medium justify-start">
              <Clock className="h-4 w-4" />
              <span>
                {mm}:{ss} Time Left
              </span>
            </div>
          </div>

          {/* Body */}
          <div className="px-6 md:px-10 py-6 md:py-8">
            <FadeSlideIn key={index}>
              {!showReview ? (
                <div className="text-center dark:[&>h1]:text-neutral-100 dark:[&>p]:text-gray-300">
                  <h1 className="text-xl md:text-2xl font-bold text-[#20293A]">Speaking</h1>
                  <p className="mt-1.5 text-gray-600 text-sm md:text-base">Listen to the prompt and answer clearly.</p>

                  <p className="mt-4 md:mt-6 text-lg md:text-xl font-bold text-[#20293A] dark:text-neutral-100">
                    {promptText}
                  </p>

                  {!isRecording ? (
                    <div className="mt-6 flex justify-center">
                      <Button variant="primary" onClick={startRecording}>Start Recording</Button>
                    </div>
                  ) : (
                    <div className="mt-6">
                      <div className="mx-auto w-full max-w-[520px] h-[56px] flex items-center justify-center gap-1">
                        {wave.map((h, i) => (
                          <div key={i} className="w-2 rounded-full bg-[#F58A28]" style={{ height: `${h * 3}px` }} />
                        ))}
                      </div>
                      <p className="mt-3 text-sm text-gray-600 dark:text-neutral-300">Time remaining: {mm}:{ss}</p>
                      <div className="mt-4 flex items-center justify-center gap-3">
                        <Button variant="secondary" onClick={stopRecording}>Stop</Button>
                        <Button variant="primary" onClick={handleSubmit}>Submit</Button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center dark:[&>h1]:text-neutral-100 dark:[&>p]:text-gray-300">
                  <h1 className="text-xl md:text-2xl font-bold text-[#20293A]">Speaking</h1>
                  <p className="mt-1.5 text-gray-600 text-sm md:text-base">Listen to the audio carefully and choose the correct answer.</p>
                  <p className="mt-6 text-[#20293A] dark:text-neutral-100">Attempts left : {attemptsLeft}</p>

                  <div className="mt-6 flex items-center justify-center gap-4">
                    <Button
                      variant="outline"
                      onClick={() => {
                        if (attemptsLeft <= 0) return;
                        setAttemptsLeft((n) => n - 1);
                        setSecondsLeft(TOTAL_SECONDS);
                        setDeadline(Date.now() + TOTAL_SECONDS * 1000);
                        setShowReview(false);
                        setIsRecording(false);
                      }}
                      disabled={attemptsLeft <= 0}
                    >
                      Try Again
                    </Button>
                    <Button variant="primary" onClick={handleContinue}>Finish Test</Button>
                  </div>
                </div>
              )}
            </FadeSlideIn>
          </div>
        </div>

        <p className="text-center text-[14px]/[20px] text-[#20293A] mt-4">Ac EZClass. All rights reserved.</p>
      </section>

      {showExit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowExit(false)} />
          <div className="relative z-10 mx-4 w-full max-w-[560px] rounded-2xl bg-white p-6 md:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.12)] ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10">
            <button aria-label="Close dialog" className="absolute right-3 top-3 text-[#8C4A20] p-1" onClick={() => setShowExit(false)}>
              <X className="h-5 w-5" />
            </button>
            <h2 className="text-center text-xl md:text-2xl font-bold text-[#20293A] dark:text-neutral-100">Do you want to exit the test?</h2>
            <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-300">If you leave now, your progress will not be saved.<br />You can restart the test anytime from the beginning.</p>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="h-12 rounded-full border border-[#F58A28] text-[#F58A28] font-semibold hover:bg-[#FFF5EC]" onClick={() => setShowExit(false)}>Continue Test</button>
              <button className="h-12 rounded-full bg-[#F58A28] text-white font-bold hover:bg-[#F58A28]/90" onClick={() => router.replace('/placement-test')}>Exit</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default function SpeakingQuestionPageWrapper() {
  return (
    <React.Suspense fallback={null}>
      <SpeakingQuestionPage />
    </React.Suspense>
  );
}
