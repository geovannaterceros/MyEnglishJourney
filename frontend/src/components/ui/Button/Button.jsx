import styles from './Button.module.css'

function Button({ children, type = 'button', ...props }) {
  return (
    <button type={type} className={styles.button} {...props}>
      {children}
    </button>
  )
}

export default Button
