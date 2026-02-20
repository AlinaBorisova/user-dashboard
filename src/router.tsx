import { createBrowserRouter, createRoutesFromElements, Route } from "react-router";
import { RootLayout } from "./routes/RootLayout/RootLayout";
import { HomePage } from "./routes/HomePage/HomePage";
import { LoginPage } from "./routes/LoginPage/LoginPage";
import { ProtectedRoute } from "./routes/ProtectedRoute/ProtectedRoute";
import { DashboardPage } from "./routes/DashboardPage/DashboardPage";
import { ProfilePage } from "./routes/ProfilePage/ProfilePage";
import { SettingsPage } from "./routes/SettingsPage/SettingsPage";
import { StatsPage } from "./routes/StatsPage/StatsPage";
import { profileLoader } from "./routes/ProfilePage/ProfilePage.loader";
import { statsLoader } from "./routes/StatsPage/StatsPage.loader";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout />}>
      <Route index element={<HomePage />} />
      <Route path="login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="dashboard" element={<DashboardPage />}>
          <Route path="profile" element={<ProfilePage />} loader={profileLoader} />
          <Route path="settings" element={<SettingsPage />} loader={profileLoader} />
          <Route path="stats" element={<StatsPage />} loader={statsLoader} />
        </Route>
      </Route>
    </Route>
  )
);

/*export const router = createBrowserRouter([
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
                path: "profile",
                Component: ProfilePage,
                loader: profileLoader
              },
              {
                path: "settings",
                Component: SettingsPage,
                loader: profileLoader,
              },
              {
                path: "stats",
                Component: StatsPage,
                loader: statsLoader,
              },
            ]
          }
        ]
      }

    ],
  },
]);
*/
