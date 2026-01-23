import { HttpResponse } from "msw";
import type { ApiSchemas } from "../..";
import { http } from "../http";

const users: ApiSchemas["User"][] = [
  {
    id: "user-1",
    email: "test@gmail.com",
  },
];

const userPasswords = new Map<string, string>();
userPasswords.set("test@gmail.com", "123456");
const mockTokens = new Map<string, string>();

export const authHandlers = [
  http.post("/auth/signup", async ({ request }) => {
    const { email, password } = await request.json();
    const candidateIndex = users.findIndex((user) => user.email === email);
    if (candidateIndex !== -1) {
      return HttpResponse.json(
        {
          message: "User has already exists",
          code: "400",
        },
        { status: 400 },
      );
    }
    const newUser: ApiSchemas["User"] = {
      id: `user-${users.length + 1}`,
      email,
    };
    userPasswords.set(email, password);
    const token = `new-token-${Date.now()}`;
    mockTokens.set(email, token);
    users.push(newUser);

    return HttpResponse.json(
      {
        accessToken: token,
        user: newUser,
      },
      { status: 201 },
    );
  }),
  http.post("/auth/signin", async ({ request }) => {
    const { email, password } = await request.json();
    const user = users.find((user) => user.email === email);
    const userPassword = userPasswords.get(email);

    if (!user?.id || userPassword !== password) {
      return HttpResponse.json(
        {
          message: "Wrong credentials",
          code: "401",
        },
        { status: 401 },
      );
    }

    const token = `new-token-${Date.now()}`;
    mockTokens.set(email, token);

    return HttpResponse.json(
      {
        accessToken: token,
        user,
      },
      { status: 201 },
    );
  }),
];
