import styles from './LoginPage.module.css';
import { useNavigate } from 'react-router';

export function LoginPage() {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    console.log({'email': email, 'password': password});

    localStorage.setItem('isAuthenticated', 'true');
    navigate('/dashboard');
  }

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleSubmit} className={styles.loginForm}>
        <div className={styles.inputContainer}>
          <label htmlFor="email" className={styles.label}>Email</label>
          <input type="email" id="email" name="email" className={styles.input} />
        </div>
        <div className={styles.inputContainer}>
          <label htmlFor="password" className={styles.label}>Password</label>
          <input type="password" id="password" name="password" className={styles.input} />
        </div>
        <button type="submit" className={styles.loginButton}>Login</button>

      </form>
    </div>
  )
}