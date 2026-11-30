import Link from "next/link";
import { SectionHeader } from "./section-header";
import { REPO_URL } from "@/lib/site";

const PARTS = [
  { name: "Fast similarity search", what: "Finds the closest matches without checking every item.", live: true, doc: "search" },
  { name: "Crash-safe writes", what: "With synchronous writes, NuclaDB flushes its log to disk before acknowledging.", live: true, doc: "durability" },
  { name: "Quick restarts", what: "Reloads from a saved file instead of starting over.", live: true, doc: "restarts" },
  { name: "Many apps, one server", what: "Each app gets its own space, key and limits.", live: true, doc: "tenants" },
  { name: "Works from any language", what: "gRPC, REST, a CLI, and clients for Go, Python and TypeScript.", live: true, doc: "api" },
  { name: "Memory for AI agents", what: "Lets Claude and other agents save and search notes.", live: true, doc: "mcp", site: "/docs/mcp" },
  { name: "Compression", what: "On SIFT-1M, SQ8 uses about half the memory at similar recall and speed. PQ saves more memory and searches more slowly.", live: true, doc: "compression" },
  { name: "Multiple machines", what: "Replicates shards across servers. Cluster testing to date used multiple processes on one machine.", live: true, doc: "cluster" },
];

export function ProductSection() {
  return (
    <section id="features" className="bg-cream pt-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader title="What it does">
          <p>Everything is written from scratch in Go. Each row links to a short guide with the numbers behind it.</p>
        </SectionHeader>

        <ul className="mt-10 border-t border-ink">
          {PARTS.map((p, i) => (
            <li key={p.name}>
              <Link
                href={p.site ?? `${REPO_URL}/blob/main/docs/features/${p.doc}.md`}
                {...(p.site ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                className="group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 border-b border-ink/15 px-2 py-5 transition-colors duration-200 hover:bg-ink md:grid-cols-[3.5rem_16rem_minmax(0,1fr)_9rem] md:px-4"
              >
                <span className="font-mono-ui text-[0.85rem] text-ink-faint transition-colors group-hover:text-glow-cyan">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[1.15rem] font-medium tracking-[-0.01em] text-ink transition-colors group-hover:text-cream">{p.name}</span>
                <span className="order-4 col-span-2 col-start-2 text-ink-soft transition-colors group-hover:text-cream/70 md:order-none md:col-span-1 md:col-start-auto">
                  {p.what}
                  <span className="mt-1 block font-mono-ui text-[0.78rem] text-glow-cyan opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">Read the guide ↗</span>
                </span>
                <span className={`flex items-center gap-2 justify-self-end font-mono-ui text-[0.78rem] ${p.live ? "text-teal group-hover:text-glow-cyan" : "text-rust group-hover:text-glow-amber"}`}>
                  <span className={`h-2 w-2 rounded-full ${p.live ? "bg-current" : "border border-current"}`} />
                  {p.live ? "in the server" : "coming next"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
