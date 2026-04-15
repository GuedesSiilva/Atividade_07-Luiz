import styles from './style.module.css'

export function DefaultButton() {
  return (
    <button
      type="submit"
      className={styles.button}
    >
      Entrar
    </button>
  )
}