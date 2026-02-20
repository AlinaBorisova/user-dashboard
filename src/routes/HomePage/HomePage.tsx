import { useNavigate } from "react-router";
import styles from './HomePage.module.css';

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Welcome</h1>
      <p>Please login to continue</p>
      <button
        onClick={() => navigate('/login')}
        className={styles.loginButton}
      >
        Login
      </button>
    </div>
  )
}