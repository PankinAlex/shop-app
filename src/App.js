import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";
import { FavouritesProvider } from "./context/FavouritesContext.jsx";
import Navbar from "./components/Navbar.jsx";
import { lazy, Suspense } from "react";

import "./App.css";

// Ленивая загрузка — страницы грузятся только когда нужны
const Home = lazy(() => import("./pages/Home.jsx"));
const Cart = lazy(() => import("./pages/Cart.jsx"));
const Favourites = lazy(() => import("./pages/Favourites.jsx"));
const ProductDetail = lazy(() => import("./pages/ProductDetail.jsx"));

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <FavouritesProvider>
          <Navbar />

          {/* Suspense показывает заглушку пока страница загружается */}
          <Suspense fallback={<div style={styles.loading}>Загрузка...</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/favourites" element={<Favourites />} />
              <Route path="/product/:id" element={<ProductDetail />} />
            </Routes>
          </Suspense>

        </FavouritesProvider>
      </CartProvider>
    </BrowserRouter>
  );
}

const styles = {
  loading: {
    color: "#ffffff",
    backgroundColor: "#0f3460",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
  },
};

export default App;
