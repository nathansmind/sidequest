"use client";

import { useEffect, useState } from "react";

const SLUGS = ["sidequest", "checkpoint", "onward"];

export default function InstallAll() {
  const [origin, setOrigin] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const displayOrigin = origin || "https://your-site.vercel.app";

  function getCommands() {
    return SLUGS.map(
      (s) => `curl -o ~/.claude/commands/${s}.md ${displayOrigin}/skills/${s}.md`
    ).join("\n");
  }

  async function copy() {
    await navigator.clipboard.writeText(getCommands());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-700">
        <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">terminal</span>
        <button
          onClick={copy}
          className="text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
        >
          {copied ? "Copied!" : "Copy all"}
        </button>
      </div>
      <pre className="px-4 py-4 text-sm font-mono text-zinc-700 dark:text-zinc-300 overflow-x-auto leading-relaxed whitespace-pre-wrap break-all">
        {SLUGS.map((s) => (
          <div key={s}>{`curl -o ~/.claude/commands/${s}.md ${displayOrigin}/skills/${s}.md`}</div>
        ))}
      </pre>
    </div>
  );
}
