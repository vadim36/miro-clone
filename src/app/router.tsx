import { createBrowserRouter, redirect } from "react-router-dom";
import { App } from "./app";
import { ROUTES } from "@/shared/model/routes";
import { Providers } from "./providers";
import { protectedLoader, ProtectedRoute } from "./protected-route";
import { AppHeader } from "@/features/header";

export const router = createBrowserRouter([
  {
    element: (
      <Providers>
        <App />
      </Providers>
    ),
    children: [
      {
        loader: protectedLoader,
        element: (
          <>
            <AppHeader />
            <ProtectedRoute />
          </>
        ),
        children: [
          {
            path: ROUTES.BOARDS,
            lazy: () => import("@/features/boards-list/boards-list.page"),
          },
          {
            path: ROUTES.BOARD,
            lazy: () => import("@/features/board/board.page"),
          },
          {
            path: ROUTES.FAVORITE_BOARDS,
            lazy: () => import("@/features/boards-list/boards-list-favorite"),
          },
          {
            path: ROUTES.RECENT_BOARDS,
            lazy: () =>
              import("@/features/boards-list/boards-list-recent.page"),
          },
        ],
      },
      {
        path: ROUTES.SIGNIN,
        lazy: () => import("@/features/auth/signin.page"),
      },
      {
        path: ROUTES.SIGNUP,
        lazy: () => import("@/features/auth/signup.page"),
      },
      {
        path: ROUTES.HOME,
        loader: () => redirect(ROUTES.BOARDS),
      },
    ],
  },
]);
