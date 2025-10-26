import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Sidebar from '../Sidebar/Sidebar';
import styles from './Navbar.module.css';
import { useShop } from "../../contexts/ShopContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart = {} } = useShop() || {};

  return (
    <>
      <nav className={styles.navbar}>
        <div>
          <Link to='/'>The Odin Shop</Link>
        </div>
        <div className={styles.alignRight}>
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
          <div className={styles.hamburgerContainer}>
            <button className={styles.hamburgerBtn} onClick={() => setMenuOpen((prev) => !prev)}>
              <span className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}></span>
            </button>
          </div>
        </div>

        {menuOpen && <Sidebar />}
      </nav>
    </>
  )
}

export default Navbar
