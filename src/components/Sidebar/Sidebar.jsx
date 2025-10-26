import { NavLink } from "react-router-dom"
import styles from './Sidebar.module.css'
import { useShop } from "../../contexts/ShopContext"

const Sidebar = () => {
  const { cart = {} } = useShop() || {};

  return (
    <div className={styles.navLinks}>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/shop">Shop</NavLink>
      <NavLink className={styles.cartBtn} to="/cart">
        🛒
        {Object.keys(cart).length > 0 && (
          <small className={styles.cartCount}>{Object.keys(cart).length}</small>
        )}
      </NavLink>
    </div>
  )
}

export default Sidebar
