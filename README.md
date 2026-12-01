# NuclaDB Web

The website, documentation, and hosted demo console for NuclaDB, an open-source vector database with HNSW search, durable storage, and Raft replication.

[Live site](https://nucladb-web.vercel.app) · [Documentation](https://nucladb-web.vercel.app/docs) · [Benchmarks](https://nucladb-web.vercel.app/docs/benchmarks) · [Database source](https://github.com/Rakshit-gen/NuclaDB)

| Route | What you can do |
| --- | --- |
| `/` | Explore the architecture and benchmark results, and insert and search vectors in a browser playground powered by the Go engine compiled to WebAssembly. |
| `/docs` | Browse and search setup guides, API and CLI references, distributed deployment notes, and benchmark methodology. |
| `/console` | Sign in with Clerk, set up a demo index, and issue or revoke tenant-scoped API keys. |

## Run locally

Use Node.js 20.9 or newer and pnpm 10.23.0, the version pinned in `package.json`.

```bash
git clone https://github.com/Rakshit-gen/nucladb-web.git
cd nucladb-web
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). The homepage, docs, and browser playground run without a NuclaDB server. The playground loads its worker and WASM binary from `public/wasm/`.

### Configure the console

Create `.env.local` with Clerk development keys and credentials for a NuclaDB instance with API authentication enabled.

```dotenv
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_replace_me
CLERK_SECRET_KEY=sk_test_replace_me
NUCLADB_URL=http://127.0.0.1:8080
NUCLADB_ADMIN_KEY=replace_with_your_local_admin_key
```

Set `NUCLADB_URL` to the base URL of the instance's HTTP API. If omitted, the console targets the hosted demo at `https://nucladb-demo.onrender.com`. The console uses the admin key on the server to provision tenants and manage their keys. Keep `CLERK_SECRET_KEY` and `NUCLADB_ADMIN_KEY` server-side. [NuclaDB server and authentication setup](https://github.com/Rakshit-gen/NuclaDB/blob/main/docs/server.md#api)

Restart the dev server after changing the environment, then open [the local console](http://localhost:3000/console). The hosted demo uses ephemeral storage. Clerk retains the workspace configuration so the console can recreate a tenant after a reset. Vectors and issued keys need to be recreated after a reset.

## Where to make changes

| Change | Files |
| --- | --- |
| Homepage and interactive components | [`src/app/page.tsx`](src/app/page.tsx), [`src/components/`](src/components/) |
| Docs content and sidebar order | [`content/docs/`](content/docs/), [`content/docs/meta.json`](content/docs/meta.json) |
| Benchmark charts and detailed results | [`src/components/benchmarks-section.tsx`](src/components/benchmarks-section.tsx), [`content/docs/benchmarks.mdx`](content/docs/benchmarks.mdx) |
| Console screens, authentication, and backend calls | [`src/app/console/`](src/app/console/), [`src/proxy.ts`](src/proxy.ts), [`src/lib/nucladb-admin.ts`](src/lib/nucladb-admin.ts) |
| Install command and social metadata | [`src/lib/site.ts`](src/lib/site.ts), [`src/app/layout.tsx`](src/app/layout.tsx) |

Fumadocs generates `.source/` from the MDX files and uses the same content for the docs search endpoint at `/api/search`. Edit the MDX source and update `meta.json` when adding a page to the sidebar.

When updating benchmarks, link to the measured output and include the hardware, dataset, concurrency, and recall or latency alongside throughput. The Apple M4 SIFT-1M benchmark and the Google Cloud cluster benchmark use different workloads. [Published benchmark results](https://nucladb-web.vercel.app/docs/benchmarks)

## Verify and deploy

```bash
pnpm lint
pnpm build
pnpm start
```

`pnpm start` serves the production build locally. The build fetches IBM Plex Sans and IBM Plex Mono from Google Fonts. If Turbopack cannot bind a local port for the MDX loader, run `pnpm exec next build --webpack`.

Vercel deploys the public site from `main`. Configure the console variables in Vercel for each environment that serves the console. If you deploy under a different hostname, update `metadataBase` and the Open Graph URL in [`src/app/layout.tsx`](src/app/layout.tsx).
