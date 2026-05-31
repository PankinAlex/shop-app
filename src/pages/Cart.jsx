import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cartItems, removeFromCart, getTotalPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <main style={styles.container}>
        <h1 style={styles.heading}>🛒 Корзина</h1>
        <p style={styles.empty}>Корзина пуста</p>
      </main>
    );
  }

  return (
    <main style={styles.container}>
      <h1 style={styles.heading}>🛒 Корзина</h1>

      {cartItems.map((item) => (
        <article key={item.id} style={styles.item}>
          <Link to={`/product/${item.id}`} style={styles.imageLink}>
            <img src={item.image} alt={item.title} style={styles.image} />
          </Link>

          <div style={styles.info}>
            <Link to={`/product/${item.id}`} style={styles.productLink}>
              {item.title}
            </Link>

            <p style={styles.price}>
              {item.price} ₽ × {item.quantity}
            </p>
          </div>

          <button
            type="button"
            style={styles.removeButton}
            onClick={() => removeFromCart(item.id)}
            aria-label={`Удалить ${item.title} из корзины`}
          >
            ×
          </button>
        </article>
      ))}

      <div style={styles.total}>
        <strong>Итого: {getTotalPrice()} ₽</strong>
      </div>
    </main>
  );
}

const styles = {
  container: {
    backgroundColor: "#0f3460",
    minHeight: "100vh",
    padding: "30px",
  },
  heading: {
    color: "#ffffff",
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "32px",
  },
  empty: {
    color: "#ffffff",
    textAlign: "center",
    fontSize: "20px",
  },
  item: {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#16213e",
    borderRadius: "12px",
    padding: "16px",
    marginBottom: "16px",
    gap: "20px",
  },
  imageLink: {
    display: "block",
    flexShrink: 0,
  },
  image: {
    width: "80px",
    height: "80px",
    objectFit: "contain",
    backgroundColor: "#ffffff",
    borderRadius: "8px",
    cursor: "pointer",
  },
  info: {
    flex: 1,
  },
  productLink: {
    display: "inline-block",
    color: "#ffffff",
    fontSize: "18px",
    fontWeight: "bold",
    textDecoration: "none",
    marginBottom: "8px",
    cursor: "pointer",
  },
  price: {
    color: "#ff6b81",
    fontSize: "16px",
    fontWeight: "bold",
    margin: 0,
  },
  removeButton: {
    backgroundColor: "#e94560",
    color: "#ffffff",
    border: "none",
    borderRadius: "50%",
    width: "32px",
    height: "32px",
    cursor: "pointer",
    fontSize: "20px",
    lineHeight: "32px",
    textAlign: "center",
  },
  total: {
    color: "#ffffff",
    textAlign: "right",
    fontSize: "22px",
    marginTop: "20px",
    padding: "16px",
    backgroundColor: "#16213e",
    borderRadius: "12px",
  },
};

export default Cart;
