import React from "react";
import StoryContainerDesktop from "./story-container-desktop";
import StoryContainerMobile from "./story-container-mobile";

export default function StoryContainer() {
  return (
    <>
      <StoryContainerDesktop />
      <StoryContainerMobile />
    </>
  );
}
