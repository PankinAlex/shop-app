import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useFavourites } from "../context/FavouritesContext";
import { isAuthenticated, getUser, removeAuth } from "../utils/auth";

function Navbar() {
  const { getTotalCount } = useCart();
  const { favourites } = useFavourites();
  const navigate = useNavigate();

  const auth = isAuthenticated();
  const user = getUser();

  const handleLogout = () => {
    removeAuth();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>
        🛍️ MyShop
      </Link>

      <div style={styles.links}>

        {/* Индикатор авторизации */}
        {auth ? (
          <>
            <span style={styles.userName}>
              👤 {user?.name || user?.email}
            </span>
            <button onClick={handleLogout} style={styles.logoutButton}>
              Выйти
            </button>
          </>
        ) : (
          <Link to="/login" style={styles.loginButton}>
            Войти
          </Link>
        )}

        <Link to="/favourites" style={styles.favouritesButton}>
          ❤️ Избранное ({favourites.length})
        </Link>

        <Link to="/cart" style={styles.cartButton}>
          🛒 Корзина ({getTotalCount()})
        </Link>

      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#1a1a2e",
    boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
  },
  logo: {
    color: "#ff6b81",
    textDecoration: "none",
    fontSize: "24px",
    fontWeight: "bold",
  },
  links: {
    display: "flex",
    gap: "14px",
    alignItems: "center",
  },
  userName: {
    color: "#a0aec0",
    fontSize: "14px",
  },
  logoutButton: {
    color: "#ffffff",
    fontSize: "14px",
    backgroundColor: "#4a5568",
    padding: "6px 14px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
  },
  loginButton: {
    color: "#ffffff",
    textDecoration: "none",
    fontSize: "14px",
    backgroundColor: "#4a5568",
    padding: "6px 14px",
    borderRadius: "8px",
  },
  favouritesButton: {
    color: "#ffffff",
    textDecoration: "none",
    fontSize: "16px",
    backgroundColor: "#334155",
    padding: "8px 16px",
    borderRadius: "8px",
  },
  cartButton: {
    color: "#ffffff",
    textDecoration: "none",
    fontSize: "16px",
    backgroundColor: "#e94560",
    padding: "8px 16px",
    borderRadius: "8px",
  },
};

export default React.memo(Navbar);
