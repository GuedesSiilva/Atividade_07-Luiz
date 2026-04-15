import styles from './style.module.css'

export function DefaultInput({ type, placeholder, icon: Icon }) {
  return (
    <div className={styles.inputGroup}>
      {Icon && <Icon className={styles.icon} />}

      <input
        type={type}
        placeholder={placeholder}
        className={styles.input}
      />
    </div>
  )
}