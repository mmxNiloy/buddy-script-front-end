import React from "react";
import DesktopNavMenu from "./desktop-nav-menu";
import MobileNavMenu from "./mobile-nav-menu";

export default function Navbar() {
  return (
    <>
      <DesktopNavMenu />
      <MobileNavMenu />
    </>
  );
}
