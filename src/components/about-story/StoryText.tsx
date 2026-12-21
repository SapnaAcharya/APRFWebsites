"use client";

import { createContext, useContext, type ReactNode } from "react";
import { aboutText, type AboutText } from "@/content/pages/about";

/*
 * The About story's step names and roles (Mission · our path, ...), shared
 * with the progress map and the section tags. Edited in Admin → Page
 * wording → About; the About page provides them around the story sections.
 */
const StoryTextContext = createContext<AboutText["story"]>(aboutText.story);

export function StoryTextProvider({ text, children }: { text: AboutText["story"]; children: ReactNode }) {
  return <StoryTextContext.Provider value={text}>{children}</StoryTextContext.Provider>;
}

export function useStoryText(): AboutText["story"] {
  return useContext(StoryTextContext);
}
