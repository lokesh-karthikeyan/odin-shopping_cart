import styles from './ShopError.module.css'

const ShopError = ({ message }) => {
  return (
    <div className={styles.errorContainer}>
      <h2 className={styles.errorHeader}>Oops! Something went wrong.</h2>
      <p className={styles.errorMessage}>{message}</p>
    </div>
  )
}

export default ShopError;
