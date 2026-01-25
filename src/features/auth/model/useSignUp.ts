import { rqClient, type ApiSchemas } from "@/shared/api";
import { ROUTES } from "@/shared/model/routes";
import { useNavigate } from "react-router-dom";

export function useSignUp() {
  const navigate = useNavigate();
  const signUpMutation = rqClient.useMutation("post", "/auth/signup", {
    onSuccess() {
      navigate(ROUTES.HOME);
    },
  });

  return {
    signUp: (data: ApiSchemas["SignUpRequest"]) => {
      signUpMutation.mutate({ body: data });
    },
    isPending: signUpMutation.isPending,
    error: signUpMutation.error ? signUpMutation.error.message : undefined,
  };
}
