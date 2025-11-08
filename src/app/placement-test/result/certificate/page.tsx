"use client";
import React from "react";

function Donut({ value = 65, size = 140 }: { value?: number; size?: number }) {
  const angle = Math.max(0, Math.min(100, value)) * 3.6;
  return (
    <div
      aria-label={`Score ${value}`}
      className="rounded-full flex items-center justify-center"
      style={{
        width: size,
        height: size,
        background: `conic-gradient(#F58A28 ${angle}deg, #E6E6E6 0)`,
      }}
    >
      <div className="rounded-full bg-white flex items-center justify-center" style={{ width: size - 28, height: size - 28 }}>
        <div className="text-3xl font-extrabold text-[#F58A28]">{value}</div>
      </div>
    </div>
  );
}

function SmallDonut({ value = 80 }: { value?: number }) {
  return <Donut value={value} size={96} />;
}

export default function CertificatePage() {
  const today = new Date();
  const dateStr = today.toLocaleDateString(undefined, {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const score = 65;
  const certId = "ZEZPT_2025_10_Z01";

  const handlePrint = () => window.print();

  React.useEffect(() => {
    const id = setTimeout(() => {
      try { window.print(); } catch {}
    }, 400);
    return () => clearTimeout(id);
  }, []);

  return (
    <main className="min-h-screen w-full bg-[#F7F7F7] py-6 print:bg-white">
      <section className="mx-auto w-[794px] max-w-full bg-white rounded-xl shadow ring-1 ring-black/5">
        {/* Print helper bar (hidden on print) */}
        <div className="flex items-center justify-end px-6 py-3 border-b bg-white sticky top-0 z-10 print:hidden">
          <button onClick={handlePrint} className="h-10 rounded-full bg-[#F58A28] px-5 text-white font-bold">Download as PDF</button>
        </div>

        {/* Page content */}
        <div className="p-0">
          {/* Banner */}
          <div className="h-[160px] w-full rounded-t-xl bg-[linear-gradient(135deg,#F9A44A, #F58A28)] text-white">
            <div className="h-full flex items-center justify-between px-8">
              <div>
                <div className="text-2xl md:text-3xl font-extrabold tracking-wide">ENGLISH</div>
                <div className="text-2xl md:text-3xl font-extrabold tracking-wide -mt-1">CERTIFICATE</div>
                <div className="mt-2 text-sm opacity-90">has successfully completed the EZClass English Placement Test.</div>
              </div>
              <img src="/logo-hd.png" alt="EZClass" className="h-10 md:h-12" />
            </div>
          </div>

          {/* Identity */}
          <div className="px-8 py-6">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-extrabold text-[#20293A]">John Doe</h1>
                <p className="text-sm text-gray-600">johndoe@mail.com</p>

                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  {[
                    "Grammar & Vocabulary",
                    "Reading",
                    "Listening",
                    "Writing",
                  ].map((t) => (
                    <div key={t} className="flex items-center gap-2 text-[#20293A]">
                      <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#F58A28]" /> {t}
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-right text-sm text-[#20293A] font-semibold">
                Awarded on {dateStr}
              </div>
            </div>

            <div className="mt-6">
              <div className="font-semibold text-[#20293A]">Level Description</div>
              <p className="mt-1 text-sm text-gray-700">
                Can understand complex ideas, express opinions clearly, and use English confidently in both academic and professional settings.
              </p>
              <p className="mt-3 text-sm">
                <span className="font-semibold text-[#20293A]">Link :</span> <span className="text-sky-600">cert.ezclass.io/zept_2025_10_z01</span>
              </p>
            </div>
          </div>

          {/* Overall score */}
          <div className="px-6 pb-2">
            <div className="rounded-2xl border border-black/10 p-6">
              <div className="font-semibold text-[#20293A] mb-4">Overall Score</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="flex items-center justify-center"><Donut value={score} /></div>
                <div>
                  <div className="font-bold text-[#20293A]">Advanced : CEFR B1</div>
                  <ul className="mt-2 space-y-2 text-sm text-gray-700">
                    <li className="flex gap-2"><span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#F58A28] inline-block" /> Can understand a wide range of demanding, longer texts, and recognize implicit meaning.</li>
                    <li className="flex gap-2"><span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#F58A28] inline-block" /> Can express themselves fluently and spontaneously, using language flexibly and effectively for various purposes.</li>
                    <li className="flex gap-2"><span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#F58A28] inline-block" /> Can produce clear, well-structured, detailed text on complex subjects, with controlled use of connectors and cohesive devices.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="px-6 mt-4">
            <div className="rounded-2xl border border-black/10 p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 text-center">
                {[{ t: "Grammar & Vocab Score", v: 80, l: "C1 Advanced" }, { t: "Reading Score", v: 57, l: "A2 Intermediate" }, { t: "Listening Score", v: 80, l: "C1 Advanced" }, { t: "Writing Score", v: 80, l: "C1 Advanced" }].map((s) => (
                  <div key={s.t} className="flex flex-col items-center">
                    <SmallDonut value={s.v} />
                    <div className="mt-2 font-medium text-[#20293A]">{s.t}</div>
                    <div className="text-xs text-gray-600">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Score table */}
          <div className="px-6 mt-4 pb-8">
            <div className="rounded-2xl border border-black/10 p-6">
              <div className="font-semibold text-[#20293A] mb-3">Score Table</div>
              <div className="grid grid-cols-5 gap-3">
                {[
                  { r: "0–20", c: "A0", t: "Starter" },
                  { r: "21–35", c: "A1", t: "Beginner" },
                  { r: "36–50", c: "A2", t: "Elementary" },
                  { r: "51–65", c: "B1", t: "Intermediate", h: true },
                  { r: "66–80", c: "B2", t: "Upper-Intermediate" },
                ].map((x) => (
                  <div key={x.c} className={`rounded-xl p-4 text-center ring-1 ring-black/5 ${x.h ? "bg-[#FFF5EC] border border-[#F58A28]" : "bg-white"}`}>
                    <div className="text-xs text-gray-600">{x.r}</div>
                    <div className={`mt-1 text-lg font-bold ${x.h ? "text-[#F58A28]" : "text-[#20293A]"}`}>{x.c}</div>
                    <div className="text-xs text-gray-600">{x.t}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-sm"><span className="font-semibold text-[#20293A]">Certificate ID :</span> {certId}</div>
              <p className="mt-6 text-center text-xs text-gray-600">
                EZclass is an online platform that passionately offers high-quality english learning services
                to individuals of all ages, driven by its dedication to educational excellence, innovative
                approaches, and the achievement of students.
              </p>
              <p className="mt-3 text-center text-xs text-gray-600">© EZClass. All rights reserved.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Print specific */}
      <style>{`@media print{ @page{ size: A4; margin: 0 } body{ -webkit-print-color-adjust: exact; print-color-adjust: exact } .print\:hidden{ display:none !important } }`}</style>
    </main>
  );
}
