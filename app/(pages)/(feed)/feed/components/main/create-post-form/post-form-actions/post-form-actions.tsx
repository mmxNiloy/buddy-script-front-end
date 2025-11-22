import React from "react";
import PostFormActionsDesktop from "./post-form-actions-desktop";
import PostFormActionsMobile from "./post-form-action-mobile";

export default function PostFormActions() {
  return (
    <>
      <PostFormActionsDesktop />
      <PostFormActionsMobile />
    </>
  );
}
