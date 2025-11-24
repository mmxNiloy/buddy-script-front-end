"use client";

import Link from "next/link";
import React, { useCallback, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  RegistrationDto,
  TRegistrationDto,
} from "@/app/(server)/lib/dtos/auth.dto";
import { register } from "@/app/(server)/actions/auth.actions";
import { toast } from "sonner";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { useRouter } from "next/navigation";

export default function RegistrationForm() {
  const [submitting, startSubmit] = useTransition();

  const form = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    resolver: zodResolver(RegistrationDto),
    disabled: submitting,
  });

  const router = useRouter();

  const handleRegister = useCallback(
    (data: TRegistrationDto) => {
      startSubmit(async () => {
        const response = await register(data);

        if (response.ok) {
          toast.success(response.message);

          router.push("/login");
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
          <div className="_social_registration_right">
            <div className="_social_registration_right_image">
              <img src="/assets/images/registration.png" alt="Image" />
            </div>
            <div className="_social_registration_right_image_dark">
              <img src="/assets/images/registration1.png" alt="Image" />
            </div>
          </div>
        </div>
        <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
          <div className="_social_registration_content">
            <div className="_social_registration_right_logo _mar_b28">
              <img
                src="/assets/images/logo.svg"
                alt="Image"
                className="_right_logo"
              />
            </div>
            <p className="_social_registration_content_para _mar_b8">
              Get Started Now
            </p>
            <h4 className="_social_registration_content_title _titl4 _mar_b50">
              Registration
            </h4>
            <button
              type="button"
              className="_social_registration_content_btn _mar_b40"
            >
              <img
                src="/assets/images/google.svg"
                alt="Image"
                className="_google_img"
              />{" "}
              <span>Register with google</span>
            </button>
            <div className="_social_registration_content_bottom_txt _mar_b40">
              {" "}
              <span>Or</span>
            </div>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(handleRegister)}
                className="_social_registration_form"
              >
                <div className="row">
                  <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                    <div className="_social_registration_form_input _mar_b14">
                      <label className="_social_registration_label _mar_b8">
                        First Name
                      </label>
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <input
                                className="form-control _social_registration_input"
                                placeholder="John"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                  <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                    <div className="_social_registration_form_input _mar_b14">
                      <label className="_social_registration_label _mar_b8">
                        Last Name
                      </label>
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <input
                                placeholder="Doe"
                                className="form-control _social_registration_input"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                  <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                    <div className="_social_registration_form_input _mar_b14">
                      <label className="_social_registration_label _mar_b8">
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
                                placeholder="example@email.com"
                                className="form-control _social_registration_input"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                  <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                    <div className="_social_registration_form_input _mar_b14">
                      <label className="_social_registration_label _mar_b8">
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
                                placeholder="Password"
                                className="form-control _social_registration_input"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                  <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                    <div className="_social_registration_form_input _mar_b14">
                      <label className="_social_registration_label _mar_b8">
                        Repeat Password
                      </label>
                      <FormField
                        control={form.control}
                        name="confirmPassword"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <input
                                type="password"
                                placeholder="Repeat Password"
                                className="form-control _social_registration_input"
                                {...field}
                              />
                            </FormControl>

                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-12 col-xl-12 col-md-12 col-sm-12">
                    <div className="form-check _social_registration_form_check">
                      <input
                        className="form-check-input _social_registration_form_check_input"
                        type="radio"
                        name="flexRadioDefault"
                        id="flexRadioDefault2"
                        checked
                      />
                      <label
                        className="form-check-label _social_registration_form_check_label"
                        htmlFor="flexRadioDefault2"
                      >
                        I agree to terms & conditions
                      </label>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-12 col-md-12 col-xl-12 col-sm-12">
                    <div className="_social_registration_form_btn _mar_t40 _mar_b60">
                      <button
                        disabled={submitting}
                        type="submit"
                        className="_social_registration_form_btn_link _btn1 disabled:opacity-50"
                      >
                        Register
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </Form>
            <div className="row">
              <div className="col-xl-12 col-lg-12 col-md-12 col-sm-12">
                <div className="_social_registration_bottom_txt">
                  <p className="_social_registration_bottom_txt_para">
                    Already have an account? <Link href="/login">Login</Link>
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
