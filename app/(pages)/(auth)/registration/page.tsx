import React from "react";
import RegistrationForm from "./components/registration-form";
import RegistrationPageBackdrop from "./components/registration-page-backdrop";

export default function RegistrationPage() {
  return (
    <section className="_social_registration_wrapper _layout_main_wrapper">
      <RegistrationPageBackdrop />

      <div className="_social_registration_wrap">
        <RegistrationForm />
      </div>
    </section>
  );
}
