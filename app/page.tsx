import { readFileSync } from "fs";
import { join } from "path";
import CopyButton from "./components/CopyButton";
import InstallAll from "./components/InstallAll";

function readSkill(slug: string): string {
  return readFileSync(join(process.cwd(), "public", "skills", `${slug}.md`), "utf-8");
}

const skills = [
  {
    slug: "sidequest",
    name: "/sidequest",
    tagline: "Park a tangent idea as a todo without breaking your flow.",
    content: readSkill("sidequest"),
  },
  {
    slug: "checkpoint",
    name: "/checkpoint",
    tagline: "Review the conversation and save anything worth keeping to memory.",
    content: readSkill("checkpoint"),
  },
  {
    slug: "onward",
    name: "/onward",
    tagline: "Get back up to speed after compacting or clearing context.",
    content: readSkill("onward"),
  },
];

export default function Home() {
  return (
    <div className="min-h-full bg-white dark:bg-zinc-950">
      <main className="mx-auto max-w-2xl px-6 py-24">

        {/* Hero */}
        <h1 className="font-mono text-6xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-6">
          sidequest
        </h1>
        <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400 mb-16">
          Three slash commands for Claude Code that keep your thinking moving.
          Park ideas, save memory, and pick up where you left off — without
          losing momentum.
        </p>

        {/* Skill cards */}
        <div className="flex flex-col gap-8 mb-20">
          {skills.map((skill) => (
            <div
              key={skill.slug}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-6"
            >
              <h2 className="font-mono text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-1">
                {skill.name}
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-4">
                {skill.tagline}
              </p>
              <details className="group">
                <summary className="cursor-pointer text-xs text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors select-none">
                  View prompt
                </summary>
                <pre className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 whitespace-pre-wrap font-mono bg-zinc-50 dark:bg-zinc-900 rounded-lg p-4 overflow-auto">
                  {skill.content}
                </pre>
              </details>
              <CopyButton slug={skill.slug} content={skill.content} />
            </div>
          ))}
        </div>

        {/* Install all */}
        <div>
          <h2 className="font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
            Install all three
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
            Paste this in your terminal.
          </p>
          <InstallAll />
        </div>

      </main>
    </div>
  );
}
