import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";
import { FavouritesProvider } from "./context/FavouritesContext.jsx";
import Navbar from "./components/Navbar.jsx";

import Home from "./pages/Home.jsx";
import Cart from "./pages/Cart.jsx";
import Favourites from "./pages/Favourites.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <FavouritesProvider>
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/favourites" element={<Favourites />} />
            <Route path="/product/:id" element={<ProductDetail />} />
          </Routes>
        </FavouritesProvider>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
