"use client";

import { useEffect, useState } from "react";
import { ACCESS, isValidCode } from "@/lib/access";

type Props = {
  onUnlocked: () => void;
};

export default function AccessGate({ onUnlocked }: Props) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  // If device already unlocked, auto-unlock
  useEffect(() => {
    const unlocked = localStorage.getItem(ACCESS.STORAGE_KEY) === "true";
    if (unlocked) onUnlocked();
  }, [onUnlocked]);

  function handleUnlock() {
    setError(null);

    if (!isValidCode(code)) {
      setError(
        "That code wasn’t recognized. Double-check the code from your TPT download and try again."
      );
      return;
    }

    localStorage.setItem(ACCESS.STORAGE_KEY, "true");
    onUnlocked();
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-xl px-4 py-14">
        <div className="rounded-2xl border bg-white p-6 shadow-sm space-y-5">
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold tracking-tight">IEP Goal Generator (US)</h1>
            <p className="text-sm text-slate-600">
              Measurable, IDEA-aligned IEP goals — accuracy % only. Created by Math Science and ELA Hub.
            </p>
          </div>

          <p className="text-sm text-slate-700">
            This tool is available to purchasers of the TPT resource.
          </p>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Access code</label>
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleUnlock();
              }}
              placeholder="Enter your access code (e.g., ABCD-1234)"
              className="w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[rgb(70,16,135)] focus:ring-offset-2"
            />
            <p className="text-xs text-slate-500">
              Find your access code in the TPT download (inside the instructions PDF).
            </p>
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-900">
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={handleUnlock}
            className="w-full rounded-xl bg-[rgb(70,16,135)] px-4 py-2.5 text-sm font-medium text-white hover:bg-[rgb(56,12,110)] focus:outline-none focus:ring-2 focus:ring-[rgb(70,16,135)] focus:ring-offset-2"
          >
            Unlock tool
          </button>

          <p className="text-xs text-slate-500">
            Licensed for individual purchaser use. Please don’t share your code publicly.
          </p>

          <p className="text-xs text-slate-500">
            Having trouble? Email: <span className="font-medium">jibraancraig@gmail.com</span>
          </p>
        </div>
      </div>
    </main>
  );
}
