import { Link } from 'react-router-dom'
import styles from './Home.module.css'

const Home = () => {
  return (
    <div className={styles.hero}>
      <div className={styles.homePage}>
        <h1 className={styles.header}>Everything you love, just a click away.</h1>
        <p className={styles.text}>
          From everyday essentials to unique finds, we’ve got it all in one place.
          Browse, add to cart, and enjoy a seamless shopping experience tailored just for you.
        </p>
        <Link to='/shop' className={styles.btn}>
          Shop now
        </Link>
      </div>
    </div>
  )
}

export default Home
