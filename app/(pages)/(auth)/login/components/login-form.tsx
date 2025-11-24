"use client";

import { login } from "@/app/(server)/actions/auth.actions";
import { LoginDto, TLoginDto } from "@/app/(server)/lib/dtos/auth.dto";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useCallback, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

export default function LoginForm() {
  const [submitting, startSubmit] = useTransition();

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(LoginDto),
    disabled: submitting,
  });

  const router = useRouter();

  const handleLogin = useCallback(
    (data: TLoginDto) => {
      startSubmit(async () => {
        const response = await login(data);

        if (response.ok) {
          toast.success(response.message);

          router.replace("/feed");
        } else {
          toast.error(response.message);
        }
      });
    },
    [router]
  );

  return (
    <div className="container">
      <div className="row align-items-center">
        <div className="col-xl-8 col-lg-8 col-md-12 col-sm-12">
          <div className="_social_login_left">
            <div className="_social_login_left_image">
              <img
                src="/assets/images/login.png"
                alt="Image"
                className="_left_img"
              />
            </div>
          </div>
        </div>
        <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
          <div className="_social_login_content">
            <div className="_social_login_left_logo _mar_b28">
              <img
                src="/assets/images/logo.svg"
                alt="Image"
                className="_left_logo"
              />
            </div>
            <p className="_social_login_content_para _mar_b8">Welcome back</p>
            <h4 className="_social_login_content_title _titl4 _mar_b50">
              Login to your account
            </h4>
            <button
              type="button"
              className="_social_login_content_btn _mar_b40"
            >
              <img
                src="/assets/images/google.svg"
                alt="Image"
                className="_google_img"
              />{" "}
              <span>Or sign-in with google</span>
            </button>
            <div className="_social_login_content_bottom_txt _mar_b40">
              {" "}
              <span>Or</span>
            </div>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(handleLogin)}
                className="_social_login_form"
              >
                <div className="row">
                  <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                    <div className="_social_login_form_input _mar_b14">
                      <label className="_social_login_label _mar_b8">
                        Email
                      </label>
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <input
                                type="email"
                                className="form-control _social_login_input"
                                {...field}
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                  <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                    <div className="_social_login_form_input _mar_b14">
                      <label className="_social_login_label _mar_b8">
                        Password
                      </label>
                      <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <input
                                type="password"
                                className="form-control _social_login_input"
                                {...field}
                              />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-6 col-xl-6 col-md-6 col-sm-12">
                    <div className="form-check _social_login_form_check">
                      <input
                        className="form-check-input _social_login_form_check_input"
                        type="radio"
                        name="flexRadioDefault"
                        id="flexRadioDefault2"
                        checked
                      />
                      <label
                        className="form-check-label _social_login_form_check_label"
                        htmlFor="flexRadioDefault2"
                      >
                        Remember me
                      </label>
                    </div>
                  </div>
                  <div className="col-lg-6 col-xl-6 col-md-6 col-sm-12">
                    <div className="_social_login_form_left">
                      <p className="_social_login_form_left_para">
                        Forgot password?
                      </p>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-12 col-md-12 col-xl-12 col-sm-12">
                    <div className="_social_login_form_btn _mar_t40 _mar_b60">
                      <button
                        disabled={submitting}
                        type="submit"
                        className="_social_login_form_btn_link _btn1 disabled:opacity-50"
                      >
                        Login now
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </Form>
            <div className="row">
              <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                <div className="_social_login_bottom_txt">
                  <p className="_social_login_bottom_txt_para">
                    Dont have an account?{" "}
                    <Link href="/registration">Create New Account</Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
