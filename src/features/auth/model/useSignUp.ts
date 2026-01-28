import { publicRqClient, type ApiSchemas } from "@/shared/api";
import { ROUTES } from "@/shared/model/routes";
import { useSession } from "@/shared/model/session";
import { useNavigate } from "react-router-dom";

export function useSignUp() {
  const navigate = useNavigate();
  const { signin } = useSession();
  const signUpMutation = publicRqClient.useMutation("post", "/auth/signup", {
    onSuccess(data) {
      signin(data.accessToken);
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
