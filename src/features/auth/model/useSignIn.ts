import { rqClient, type ApiSchemas } from "@/shared/api";
import { ROUTES } from "@/shared/model/routes";
import { useNavigate } from "react-router-dom";

export function useSignIn() {
  const navigate = useNavigate();
  const signInMutation = rqClient.useMutation("post", "/auth/signin", {
    onSuccess() {
      navigate(ROUTES.HOME);
    },
  });

  return {
    signIn: (data: ApiSchemas["SignInRequest"]) => {
      signInMutation.mutate({ body: data });
    },
    isPending: signInMutation.isPending,
    error: signInMutation.error ? signInMutation.error.message : undefined,
  };
}
