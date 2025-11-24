"use server";

import { logout } from "@/app/(server)/actions/auth.actions";
import { redirect } from "next/navigation";
import React from "react";

export default async function LogoutPage() {
  await logout();
  redirect("/login");
}
