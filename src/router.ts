import { createBrowserRouter } from "react-router";
import { RootLayout } from "./routes/RootLayout/RootLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
  },
]);

