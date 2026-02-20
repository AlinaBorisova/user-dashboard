import { createBrowserRouter } from "react-router";
import { RootLayout } from "./routes/RootLayout/RootLayout";
import { HomePage } from "./routes/HomePage/HomePage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
    ],
  },
]);

