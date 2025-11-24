"use server";

import { TLoginDto, TRegistrationDto } from "../lib/dtos/auth.dto";
import { ActionResponseFactory } from "../lib/action-response-factory";
import { createClient } from "@/utils/supabase/server";

export async function login({ email, password }: TLoginDto) {
  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.log("Login error", error);
      return ActionResponseFactory.error(error.message);
    }

    return ActionResponseFactory.ok({
      message: "Login successful",
    });
  } catch (ignored) {
    return ActionResponseFactory.error(
      "Invalid credentials. Please try again."
    );
  }
}

export async function register({
  email,
  password,
  firstName,
  lastName,
}: TRegistrationDto) {
  try {
    const supabase = await createClient();

    const { error, data } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          display_name: `${firstName} ${lastName}`,
        },
      },
    });

    if (error) {
      return ActionResponseFactory.error(error.message);
    }

    return ActionResponseFactory.ok({
      message: "Registration successful",
      data: data.user?.user_metadata,
    });
  } catch (ignored) {
    return ActionResponseFactory.error(
      "Something went wrong. Please try again."
    );
  }
}

export async function logout() {
  try {
    const supabase = await createClient();
    await supabase.auth.signOut();
    return ActionResponseFactory.ok({ message: "Logout successful" });
  } catch (ignored) {
    return ActionResponseFactory.error(
      "Something went wrong. Please try again."
    );
  }
}
