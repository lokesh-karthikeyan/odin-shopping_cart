import { NavLink } from "react-router-dom"
import styles from './Sidebar.module.css'

const Sidebar = () => {
  return (
    <div className={styles.navLinks}>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/shop">Shop</NavLink>
      <NavLink to="/cart">🛒</NavLink>
    </div>
  )
}

export default Sidebar
