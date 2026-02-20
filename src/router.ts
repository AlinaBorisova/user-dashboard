import { createBrowserRouter } from "react-router";
import { RootLayout } from "./routes/RootLayout/RootLayout";
import { HomePage } from "./routes/HomePage/HomePage";
import { LoginPage } from "./routes/LoginPage/LoginPage";
import { ProtectedRoute } from "./routes/ProtectedRoute/ProtectedRoute";
import { DashboardPage } from "./routes/DashboardPage/DashboardPage";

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
      {
        Component: ProtectedRoute,
        children: [
          {
            path: "/dashboard",
            Component: DashboardPage,
            children: [
              {
                path: "/profile",
                Component: ProfilePage,
              },
              {
                path: "/settings",
                Component: SettingsPage,
              },
              {
                path: "/stats",
                Component: StatsPage,
              },
            ]
          }
        ]
      }
      
    ],
  },
]);

