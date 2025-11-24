"use client";

import React, { useState } from "react";
import ThemeSwitch from "./components/theme-switch";
import Navbar from "./components/navigation/navbar";
import Script from "next/script";
import MobileBottomNavigation from "./components/navigation/mobile-bottom-navigation";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  panelLeft: React.ReactNode;
  panelRight: React.ReactNode;
};

export default function FeedPageLayout({
  children,
  panelLeft,
  panelRight,
}: Props) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div
      className={cn(
        "_layout _layout_main_wrapper",
        isDarkMode && "_dark_wrapper"
      )}
    >
      <ThemeSwitch onSwitch={() => setIsDarkMode((oldVal) => !oldVal)} />

      <div className="_main_layout">
        <Navbar />

        <div className="container _custom_container">
          <div className="_layout_inner_wrap">
            <div className="row">
              {panelLeft}
              {children}
              {panelRight}
            </div>
          </div>
        </div>

        <MobileBottomNavigation />
      </div>

      <Script src="/assets/js/custom.js"></Script>
      <Script src="/assets/js/notification.js"></Script>
    </div>
  );
}
