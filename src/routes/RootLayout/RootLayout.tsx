import { NavLink, Outlet } from "react-router";
import styles from './RootLayout.module.css';

export function RootLayout() {
  return (
    <div className={styles.appContainer}>
      <header>
        <nav className={styles.nav}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
        </nav>
      </header>

      <main>
        <Outlet /> 
      </main>
    </div>
  )
}