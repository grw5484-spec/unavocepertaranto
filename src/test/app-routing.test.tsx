import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { articles, episodes } from "@/lib/content";

function match(path: string) {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  return router.matchRoutes(path).at(-1)?.routeId;
}

describe("App routing", () => {
  it("matches every main page instead of falling back to not found", () => {
    for (const path of [
      "/",
      "/podcast",
      "/approfondimenti",
      "/storie",
      "/territorio",
      "/chi-siamo",
      "/privacy",
      "/cookie",
    ]) {
      expect(match(path), path).not.toBe(rootRouteId);
    }
  });

  it("matches a detail page for every published article and episode", () => {
    for (const article of articles) {
      expect(match(`/approfondimenti/${article.slug}`)).toBe("/approfondimenti/$slug");
    }
    for (const episode of episodes) {
      expect(match(`/podcast/${episode.slug}`)).toBe("/podcast/$slug");
    }
  });
});
