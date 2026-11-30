"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { CopyButton } from "./copy-button";
import { INSTALL_CMD, REPO_URL } from "@/lib/site";

const CLONE = `git clone ${REPO_URL}.git && cd NuclaDB`;

const TABS = [
  {
    id: "script",
    label: "Install script",
    note: "Verifies the release with cosign or a logged-in gh, installs both binaries, and runs a demo.",
    code: `${INSTALL_CMD}
nucladb-cli quickstart`,
  },
  {
    id: "source",
    label: "From source",
    note: "Requires Go 1.26 or later. Run the server in its own terminal.",
    code: `${CLONE}
go build -o bin/ ./cmd/nucladbd ./cmd/nucladb-cli
./bin/nucladbd`,
  },
  {
    id: "docker",
    label: "Docker",
    note: "One server, data kept in a Docker volume.",
    code: `${CLONE}
docker compose up -d
curl localhost:8080/metrics`,
  },
  {
    id: "python",
    label: "Python",
    note: "Run pip install ./clients/python from a repository clone. This example uses a running server with the docs tenant from the quickstart guide.",
    code: `from nucladb import Client

with Client("localhost:9090", tenant_id="docs") as db:
    db.insert("4", [0.3, 0.3, 0.3], metadata={"title": "four"})
    for match in db.search([0.1, 0.2, 0.3], top_k=2):
        print(match.id, match.score, match.metadata)`,
  },
];

export function CtaSection() {
  const [active, setActive] = useState(TABS[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = TABS.find((t) => t.id === active)!;

  function onKey(e: React.KeyboardEvent, i: number) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const next = (i + step + TABS.length) % TABS.length;
    setActive(TABS[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <section id="get-started" className="border-t border-ink/15 bg-cream-deep py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <h2 className="text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.05] font-medium tracking-[-0.045em]">
            Run it on your machine
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-ink-soft">
            One binary, no other services to set up.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[0.92rem]">
            <Link href="/docs/quickstart" className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
              Quickstart guide
            </Link>
            <Link href="/docs/api" className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
              API reference
            </Link>
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
              Source on GitHub
            </a>
          </div>
        </div>

        <div className="min-w-0">
          <div role="tablist" aria-label="Ways to install" className="flex flex-wrap gap-x-6 border-b border-ink/15">
            {TABS.map((t, i) => (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={active === t.id}
                aria-controls={`panel-${t.id}`}
                tabIndex={active === t.id ? 0 : -1}
                onClick={() => setActive(t.id)}
                onKeyDown={(e) => onKey(e, i)}
                className={`-mb-px border-b-2 py-3 text-[0.9rem] transition-colors ${
                  active === t.id ? "border-teal text-ink" : "border-transparent text-ink-faint hover:text-ink-soft"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div role="tabpanel" id={`panel-${tab.id}`} aria-labelledby={`tab-${tab.id}`} className="pt-5">
            <p className="text-[0.88rem] leading-relaxed text-ink-soft">{tab.note}</p>
            <div className="mt-4 overflow-hidden rounded-xl bg-navy-950 shadow-[0_30px_60px_-30px_rgba(7,11,26,0.55)]">
              <div className="flex justify-end border-b border-white/10 px-3 py-2">
                <CopyButton key={tab.id} text={tab.code} dark />
              </div>
              <pre className="overflow-x-auto p-4 font-mono-ui text-[0.8rem] leading-relaxed text-white/85 sm:p-5"><code>{tab.code}</code></pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
