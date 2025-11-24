"use client";

import { useMemo } from "react";
import { TStory } from "../types/story.schema";

export function useMockStories() {
  const stories: TStory[] = useMemo(
    () =>
      Array.from({ length: 3 }, (_, idx) => ({
        id: `story-${idx + 1}`,
        bgImageUrl: `/assets/images/card_ppl${idx + 2}.png`,
        user: {
          id: `user-${idx + 2}`,
          displayName: "Ryan Roslansky",
          avatarUrl: "/assets/images/mini_pic.png",
        },
      })),
    []
  );

  return stories;
}
