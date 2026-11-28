"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { RootProvider } from "fumadocs-ui/provider/next";

// The marketing pages and console are cream-only, so they stay light. The docs have a dark palette in
// globals.css and keep the theme toggle.
export function Providers({ children }: { children: ReactNode }) {
  const isDocs = usePathname().startsWith("/docs");
  return <RootProvider theme={{ forcedTheme: isDocs ? undefined : "light" }}>{children}</RootProvider>;
}
