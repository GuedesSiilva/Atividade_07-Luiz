import styles from './style.module.css'

export function MainForm({ children }) {
  return (
    <form className={styles.form}>
      <h1>Login</h1>
      {children}
    </form>
  )
}