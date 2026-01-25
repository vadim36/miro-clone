import { Link } from "react-router-dom";
import { AuthLayout } from "./ui/auth-layout";
import { ROUTES } from "@/shared/model/routes";
import { SignUpForm } from "./ui/signup-form";

function SignUp() {
  return (
    <AuthLayout
      title="Зарегестрироваться"
      description="Создайте новый аккаунт в приложении"
      footerText={
        <>
          Уже есть аккаунт? <Link to={ROUTES.SIGNIN}>Войти</Link>
        </>
      }
      form={<SignUpForm />}
    />
  );
}

export const Component = SignUp;
