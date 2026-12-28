import { describe, expect, it } from "vitest";

import { articles, episodes, getArticle, getReadingTime } from "@/lib/content";

describe("Editorial content", () => {
  it("uses unique slugs for every article and episode", () => {
    expect(new Set(articles.map((article) => article.slug)).size).toBe(articles.length);
    expect(new Set(episodes.map((episode) => episode.slug)).size).toBe(episodes.length);
  });

  it("links every episode to an article that exists", () => {
    for (const episode of episodes) {
      expect(getArticle(episode.relatedArticleSlug)?.slug).toBe(episode.relatedArticleSlug);
    }
  });

  it("calculates a useful reading time from the article body", () => {
    for (const article of articles) {
      expect(getReadingTime(article)).toBeGreaterThanOrEqual(2);
    }
  });
});
