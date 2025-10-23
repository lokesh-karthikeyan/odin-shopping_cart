import { createBrowserRouter } from "react-router";
import AppLayout from "../layouts/AppLayout/AppLayout";
import Home from "../pages/Home/Home";
import Shop from "../pages/Shop/Shop";
import ShopError from "../pages/Shop/ShopError";
import Cart from "../pages/Cart/Cart";
import shopLoader from "../loaders/shopLoader";

const router = createBrowserRouter(
  [
    {
      element: <AppLayout />,
      children: [
        {
          path: '',
          loader: shopLoader,
          id: 'shop-data',
          errorElement: <ShopError />,
          children: [
            { index: true, element: <Home /> },
            { path: 'shop', element: <Shop /> },
            { path: 'cart', element: <Cart /> }
          ]
        }
      ]
    },
  ]
)

export default router;
