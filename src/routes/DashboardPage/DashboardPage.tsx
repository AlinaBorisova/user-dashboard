import { NavLink, Outlet } from "react-router";
import { useLocation } from "react-router";
import style from "./DashboardPage.module.css";

export function DashboardPage() {
  const location = useLocation();
  const isDashboardIndex = location.pathname === '/dashboard';

  return (
    <>
      <h1>Dashboard Page</h1>
      <div className={style.contentWrap}>
        <aside className={style.menuWrap}>
          <nav className={style.nav} >
            <NavLink to="profile">Profile</NavLink>
            <NavLink to="settings">Settings</NavLink>
            <NavLink to="stats">Stats</NavLink>
          </nav>
        </aside>
        {
          isDashboardIndex ? <h1>Hello, user</h1> : <Outlet />
        }
      </div>
    </>
  )
}