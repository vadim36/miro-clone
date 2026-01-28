import { publicRqClient, type ApiSchemas } from "@/shared/api";
import { ROUTES } from "@/shared/model/routes";
import { useSession } from "@/shared/model/session";
import { useNavigate } from "react-router-dom";

export function useSignIn() {
  const navigate = useNavigate();
  const { signin } = useSession();
  const signInMutation = publicRqClient.useMutation("post", "/auth/signin", {
    onSuccess(data) {
      signin(data.accessToken);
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
