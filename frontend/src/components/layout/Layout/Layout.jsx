import styles from './Layout.module.css'

function Layout({ children }) {
  return (
    <>
      <header className={styles.header}>
        <p className={styles.brand}>MyEnglishJourney</p>
      </header>
      <main className={styles.main}>{children}</main>
    </>
  )
}

export default Layout
