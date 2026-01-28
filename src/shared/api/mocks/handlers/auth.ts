import { HttpResponse } from "msw";
import type { ApiSchemas } from "../..";
import { http } from "../http";
import {
  createRefreshTokenCookie,
  generateTokens,
  verifyToken,
} from "../session";

const users: ApiSchemas["User"][] = [
  {
    id: "user-1",
    email: "test@gmail.com",
  },
];

const userPasswords = new Map<string, string>();
userPasswords.set("test@gmail.com", "123456");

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

    const { accessToken, refreshToken } = await generateTokens({
      userId: newUser.id,
      email,
    });
    users.push(newUser);

    return HttpResponse.json(
      {
        accessToken,
        user: newUser,
      },
      {
        status: 201,
        headers: {
          "Set-Cookie": createRefreshTokenCookie(refreshToken),
        },
      },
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

    const { accessToken, refreshToken } = await generateTokens({
      userId: user.id,
      email: user.email,
    });

    return HttpResponse.json(
      {
        accessToken,
        user,
      },
      {
        status: 201,
        headers: {
          "Set-Cookie": createRefreshTokenCookie(refreshToken),
        },
      },
    );
  }),
  http.post("/auth/refresh", async ({ cookies }) => {
    const refreshToken = cookies.refreshToken;

    if (!refreshToken) {
      return HttpResponse.json(
        {
          message: "Refresh was not found",
          code: "REFRESH_TOKEN_MISSING",
        },
        { status: 401 },
      );
    }

    try {
      const session = await verifyToken(refreshToken);
      const user = users.find((user) => user.id === session.userId);

      if (!user) {
        throw new Error("User was not found");
      }

      const { accessToken, refreshToken: newRefreshToken } =
        await generateTokens({
          userId: user.id,
          email: user.email,
        });

      return HttpResponse.json(
        {
          accessToken,
          user,
        },
        {
          status: 200,
          headers: {
            "Set-Cookie": createRefreshTokenCookie(newRefreshToken),
          },
        },
      );
    } catch (error) {
      console.error("Error refreshing token", error);
      return HttpResponse.json(
        {
          message: "Wrong refresh token",
          code: "INVALID_REFRESH_TOKEN",
        },
        { status: 401 },
      );
    }
  }),
];
