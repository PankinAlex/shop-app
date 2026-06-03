import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";
import { FavouritesProvider } from "./context/FavouritesContext.jsx";
import Navbar from "./components/Navbar.jsx";
import NetworkStatus from "./components/NetworkStatus.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import LoginPage from "./pages/LoginPage.jsx";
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

          {/* Navbar — шапка с индикатором авторизации */}
          <Navbar />

          {/* Индикатор статуса сети */}
          <NetworkStatus />

          {/* Suspense показывает заглушку пока страница загружается */}
          <Suspense fallback={<div style={styles.loading}>Загрузка...</div>}>
            <Routes>
              {/* Открытый маршрут — страница входа */}
              <Route path="/login" element={<LoginPage />} />

              {/* Защищённые маршруты */}
              <Route path="/" element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              } />
              <Route path="/cart" element={
                <ProtectedRoute>
                  <Cart />
                </ProtectedRoute>
              } />
              <Route path="/favourites" element={
                <ProtectedRoute>
                  <Favourites />
                </ProtectedRoute>
              } />
              <Route path="/product/:id" element={
                <ProtectedRoute>
                  <ProductDetail />
                </ProtectedRoute>
              } />

              {/* Любой неизвестный маршрут → на главную */}
              <Route path="*" element={<Navigate to="/" replace />} />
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
