import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App';
import Home from './home/home';
import About from './about/about';
import PrductPage from './products/prodactPage';
import 'bootstrap/dist/css/bootstrap.min.css';
import { ApiData } from './data/ApiData';
import CartPage from './cart/cartPage';
import { CartProvider } from 'react-use-cart';
import Details from './details/detailsPage';
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
      path: 'products',
     element: <PrductPage />,
      },
      {
        path: 'home',
        element: <Home />,
      },
      {
        path: 'details/:details',
        element: <Details />,
      },
      {
        path: 'cart',
        element: <CartPage />,
      },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ApiData>
    <CartProvider>
     <RouterProvider router={router} />
    </CartProvider>
     
  </ApiData>
);