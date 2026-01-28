import { useState } from "react";
import { jwtDecode } from "jwt-decode";
import { createGStore } from "create-gstore";
import { publicFetchClient } from "../api";

type Session = {
  userId: string;
  email: string;
  exp: number;
  iat: number;
};
type Token = string;

let refreshTokenPromise: Promise<Token | null> | null = null;
const TOKEN_KEY = "token";
export const useSession = createGStore(() => {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));

  function signin(newToken: Token) {
    localStorage.setItem(TOKEN_KEY, newToken);
    setToken(newToken);
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
  }

  async function getTokenOrRefreshOrThrow(): Promise<Token | null> {
    if (!token) {
      console.log("NO TOKEN");
      return null;
    }

    const session = jwtDecode<Session>(token);
    if (session.exp < Date.now() / 1000 + 1) {
      if (!refreshTokenPromise) {
        refreshTokenPromise = publicFetchClient
          .POST("/auth/refresh")
          .then((r) => {
            console.log(r);
            return r.data?.accessToken ?? null;
          })
          .then((newToken) => {
            if (newToken) {
              signin(newToken);
              return newToken;
            } else {
              logout();
              return null;
            }
          })
          .finally(() => {
            refreshTokenPromise = null;
          });
      }
      const newToken = await refreshTokenPromise;
      return newToken ?? null;
    }

    return token;
  }

  const session = token ? jwtDecode<Session>(token) : null;

  return { session, signin, logout, getTokenOrRefreshOrThrow };
});
