"use client";

import { useState } from "react";

type Mode = "curl" | "claude";

interface CopyButtonProps {
  slug: string;
  content: string;
}

export default function CopyButton({ slug, content }: CopyButtonProps) {
  const [copied, setCopied] = useState<Mode | null>(null);

  function getCurlCommand() {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    return `curl -o ~/.claude/commands/${slug}.md ${origin}/skills/${slug}.md`;
  }

  function getClaudePrompt() {
    return `Create the file ~/.claude/commands/${slug}.md with exactly this content:\n\n${content}`;
  }

  async function copy(mode: Mode) {
    const text = mode === "curl" ? getCurlCommand() : getClaudePrompt();
    await navigator.clipboard.writeText(text);
    setCopied(mode);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <div className="flex gap-2 mt-4">
      <button
        onClick={() => copy("curl")}
        className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-700 px-4 py-2 text-sm font-mono text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
      >
        {copied === "curl" ? "Copied!" : "Copy curl command"}
      </button>
      <button
        onClick={() => copy("claude")}
        className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-700 px-4 py-2 text-sm font-sans text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
      >
        {copied === "claude" ? "Copied!" : "Copy Claude prompt"}
      </button>
    </div>
  );
}
