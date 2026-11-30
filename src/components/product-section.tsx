import Link from "next/link";
import { SectionHeader } from "./section-header";

const FEATURES = [
  { name: "Search", description: "Dense, keyword, sparse and hybrid search, with named vectors, filters and grouping.", href: "/docs/features#search" },
  { name: "Storage", description: "Durable writes, snapshots for quick restarts, and SQ8 or PQ compression.", href: "/docs/features#save-memory" },
  { name: "Tenant isolation", description: "Separate indexes, scoped API keys, quotas and a cap on expensive searches.", href: "/docs/features#give-each-app-its-own-tenant" },
  { name: "Safe updates", description: "Conditional upserts and batch outcomes when a write fails partway.", href: "/docs/api#conditional-upserts" },
  { name: "Cluster and recovery", description: "Replicated shards, automatic failover, backups, readiness checks and write metrics.", href: "/docs/features#run-and-recover-a-server" },
  { name: "Clients and agents", description: "REST, gRPC, a CLI, Go, Python, TypeScript and MCP memory.", href: "/docs/features" },
];

export function ProductSection() {
  return (
    <section id="features" className="bg-cream pt-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader title="What it does">
          <Link href="/docs/features" className="underline underline-offset-4">See the feature guide</Link>
        </SectionHeader>
        <ul className="mt-8 grid gap-x-8 border-t border-ink sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ name, description, href }) => (
            <li key={name} className="border-b border-ink/15">
              <Link href={href} className="block py-4 hover:text-teal focus-visible:text-teal">
                <h3 className="text-lg font-medium">{name} <span aria-hidden="true">↗</span></h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
