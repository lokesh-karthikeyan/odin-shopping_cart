import styles from './CartItem.module.css';
import { useShop } from '../../contexts/ShopContext';

const CartItem = ({ item }) => {
  const { setCartQuantity, removeProductFromCart } = useShop();

  const handleCartOps = (event) => {
    const value = Number(event.target.value);
    setCartQuantity(String(item.id), value);
  }

  return (
    <div>
      <div className={styles.itemContainer}>
        <div className={styles.imageContainer}><img src={item.image} alt={item.title} /></div>
        <div className={styles.productInfoContainer}>
          <div className={styles.productTitle}><h4>{item.title}</h4></div>
          <div className={styles.price}><h6>{(item.price * item.quantity).toFixed(2)}</h6></div>
          <div className={styles.removeItemContainer}>
            <input
              type="number"
              name="quantity"
              min="0"
              step="1"
              max='10'
              value={item.quantity}
              onChange={(event) => handleCartOps(event)}
            />
            <button className={styles.removeItem} onClick={() => removeProductFromCart(String(item.id))}>Remove product</button>
          </div>
        </div>
      </div>
    </div >
  )
}

export default CartItem
