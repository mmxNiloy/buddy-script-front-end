import LoginForm from "./components/login-form";
import LoginPageBackdrop from "./components/login-page-backdrop";

export default function LoginPage() {
  return (
    <section className="_social_login_wrapper _layout_main_wrapper">
      <LoginPageBackdrop />
      <div className="_social_login_wrap">
        <LoginForm />
      </div>
    </section>
  );
}
