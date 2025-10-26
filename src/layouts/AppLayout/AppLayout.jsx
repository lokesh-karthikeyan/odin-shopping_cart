import { Outlet, useRouteLoaderData } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { ShopProvider } from "../../contexts/ShopContext";
import styles from './AppLayout.module.css';

const AppLayout = () => {
  const shopData = useRouteLoaderData('shop-data');

  return (
    <ShopProvider initialData={shopData}>
      <div className={styles.mainBody}>
        <Navbar />
        <main className={styles.mainContent}>
          <Outlet />
        </main>
        <Footer />
      </div>
    </ShopProvider>
  );
};

export default AppLayout;
