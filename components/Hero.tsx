"use client";
import { useRef, useState } from "react";
import Link from "next/link";

export default function Hero() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [fileName, setFileName] = useState<string>("");

  function onPick() {
    inputRef.current?.click();
  }

  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) setFileName(f.name);
  }

  return (
    <section className="relative bg-white">
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
        <div className="grid grid-cols-12 items-start gap-x-8 gap-y-12">
          {/* Copy */}
          <div className="col-span-12 lg:col-span-5">
            <div className="space-y-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1 text-sm text-gray-700 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                AI Accounting Assistant for SMEs
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-gray-900 leading-[1.05]">
                Turn raw statements into clean books — instantly
              </h1>

              <p className="text-lg text-gray-600 max-w-md">
                Upload bank statements, invoices, M-Pesa exports — get income statements, cash flow, and categorized ledgers in seconds.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  onClick={onPick}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-white shadow-sm transition hover:bg-gray-800"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14m-7-7h14" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Upload statement
                </button>
                <Link href="/dashboard" className="text-base text-blue-700 hover:text-blue-800">
                  Try with sample data
                </Link>
              </div>

              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <Check /> Auto-categorized transactions
                </li>
                <li className="flex items-center gap-2">
                  <Check /> Income, expense, and cash flow
                </li>
                <li className="flex items-center gap-2">
                  <Check /> Export to CSV / Excel
                </li>
                <li className="flex items-center gap-2">
                  <Check /> Private by default
                </li>
              </ul>

              <input ref={inputRef} type="file" className="hidden" onChange={onChange} />
              {fileName && (
                <p className="text-sm text-gray-500">
                  Selected: <span className="font-medium text-gray-700">{fileName}</span>
                </p>
              )}
            </div>
          </div>

          {/* Visual panel */}
          <div className="col-span-12 lg:col-span-7">
            <div className="relative rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
              {/* Top: Drop area */}
              <div className="grid grid-cols-12 gap-5">
                <div className="col-span-12 md:col-span-7">
                  <div className="flex h-64 items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50">
                    <div className="text-center">
                      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600/10 text-blue-700">
                        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 5v14m-7-7h14" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      <p className="text-sm font-medium text-gray-900">Drop PDFs, CSVs, or images</p>
                      <p className="text-xs text-gray-500">Bank statements, invoices, receipts</p>
                      <div className="mt-3">
                        <button onClick={onPick} className="rounded-full bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-800">
                          Choose files
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Parsing preview */}
                <div className="col-span-12 md:col-span-5">
                  <div className="space-y-4">
                    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-900">statement_mar.pdf</p>
                          <p className="text-xs text-gray-500">Parsing transactions…</p>
                        </div>
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-600/10 text-blue-700">
                          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 3v3m0 12v3m9-9h-3M6 12H3m15.364-6.364l-2.121 2.121M8.757 15.243l-2.121 2.121m0-12.728l2.121 2.121M15.243 15.243l2.121 2.121" />
                          </svg>
                        </span>
                      </div>
                      <div className="mt-3 h-1.5 w-full rounded-full bg-gray-100">
                        <div className="h-full w-2/3 rounded-full bg-blue-600" />
                      </div>
                    </div>

                    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-green-600/10 text-green-700">
                          <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </span>
                        <div>
                          <p className="text-sm font-medium text-gray-900">invoice_0323.csv parsed</p>
                          <p className="text-xs text-gray-500">154 transactions categorized</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom: quick metrics strip */}
                <div className="col-span-12">
                  <div className="grid grid-cols-3 gap-3 rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm">
                    <Stat label="Income" value="$ 128,420" trend="up" />
                    <Stat label="Expenses" value="$ 92,170" trend="down" />
                    <Stat label="Net" value="$ 36,250" trend="up" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg className="h-4 w-4 text-blue-700" viewBox="0 0 20 20" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function Stat({ label, value, trend }: { label: string; value: string; trend: "up" | "down" }) {
  const isUp = trend === "up";
  return (
    <div className="flex items-center justify-between rounded-xl bg-white px-4 py-3 shadow-sm">
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-sm font-semibold text-gray-900">{value}</p>
      </div>
      <span className={`inline-flex items-center gap-1 text-xs ${isUp ? "text-green-700" : "text-red-700"}`}>
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {isUp ? (
            <path d="M5 15l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
          )}
        </svg>
        {isUp ? "+8%" : "-3%"}
      </span>
    </div>
  );
}
