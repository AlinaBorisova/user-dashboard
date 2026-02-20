import { createBrowserRouter } from "react-router";
import { RootLayout } from "./routes/RootLayout/RootLayout";
import { HomePage } from "./routes/HomePage/HomePage";
import { LoginPage } from "./routes/LoginPage/LoginPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: "/login",
        Component: LoginPage,
      },
    ],
  },
]);

