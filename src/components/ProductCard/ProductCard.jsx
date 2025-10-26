import { useState } from "react";
import { useShop } from "../../contexts/ShopContext"
import styles from './ProductCard.module.css'

const ProductCard = ({ item }) => {
  const { cart, addToCart, removeProductFromCart } = useShop();
  const isItemAdded = (id) => !!cart?.[String(id)];
  const [quantity, setQuantity] = useState(1);
  const handleItemAdd = () => addToCart(String(item.id), quantity);

  return (
    <div className={styles.cardContainer}>
      <div className={styles.imageContainer}><img src={item.image} alt={item.title} /></div>
      <div className={styles.productTitleContainer}><h4>{item.title}</h4></div>
      <div className={styles.priceContainer}><h6>{item.price}</h6></div>
      <div className={styles.purchaseBtn}>
        {
          isItemAdded(item.id) ? (
            <button className={styles.removeBtn} onClick={() => removeProductFromCart(item.id)}>Remove from cart</button>
          ) : (
            <>
              <input
                type="number"
                name="quantity"
                min="1"
                step="1"
                max="10"
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
              />
              <button onClick={handleItemAdd}>Add to cart</button>
            </>
          )
        }
      </div>
    </div>
  )
}

export default ProductCard
