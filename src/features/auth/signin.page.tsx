import { ROUTES } from "@/shared/model/routes";
import { Link } from "react-router-dom";
import { AuthLayout } from "./ui/auth-layout";
import { SignInForm } from "./ui/signin-form";

function SignIn() {
  return (
    <AuthLayout
      title="Войти"
      description="Войдите в свой аккаунт"
      footerText={
        <>
          Нет аккаунта? <Link to={ROUTES.SIGNUP}>Зарегестрироваться</Link>
        </>
      }
      form={<SignInForm />}
    />
  );
}

export const Component = SignIn;
