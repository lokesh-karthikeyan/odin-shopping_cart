import { useShop } from '../../contexts/ShopContext';
import ShopError from './ShopError';
import styles from './Shop.module.css';
import ProductCard from '../../components/ProductCard/ProductCard';

const Shop = () => {
  const { error, message, products } = useShop();

  if (error) {
    return <ShopError message={message} />;
  }

  return (
    <div className={styles.productsContainer}>
      {products.map((product) => (
        <ProductCard item={product} key={product.id} />
      ))}
    </div>
  );
};

export default Shop;
