import CartItem from "../../components/CartItem/CartItem";
import { useShop } from "../../contexts/ShopContext";
import styles from './Cart.module.css';

const Cart = () => {
  const { cart = {}, getCartItems, clearCart } = useShop() || {};
  const cartItems = getCartItems();

  const totalPrice = () => {
    return getCartItems().reduce((sum, item) => sum + item.price * item.quantity, 0)
  }

  if (Object.keys(cart).length < 1) {
    return (
      <div className={styles.emptyCartContainer}>
        <h2 className={styles.emptyCart}>Your Shopping cart is empty!</h2>
      </div>
    )
  }
  return (
    <div className={styles.cartContainer}>
      {cartItems.map((cartItem) => (
        <CartItem key={cartItem.id} item={cartItem} />
      ))}
      <div className={styles.finaliseContainer}>
        <button className={`${styles.clearCart} ${styles.btn}`} onClick={clearCart}>Clear cart</button>
        <div className={styles.checkout}>
          <h4 className={styles.totalPrice}>Total Price:
            <span className={styles.totalAmount}>{totalPrice().toFixed(2)}</span>
          </h4>
          <button className={`${styles.checkoutBtn} ${styles.btn}`} disabled>Checkout</button>
        </div>
      </div>
    </div>
  )
}

export default Cart
