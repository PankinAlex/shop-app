import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const products = [
  {
    id: 1,
    title: "Наушники Sony",
    price: 8990,
    image: "https://placehold.co/300x300/ffffff/000000?text=Sony",
    description: "Отличные беспроводные наушники с шумоподавлением.",
  },
  {
    id: 2,
    title: "Умные часы Samsung",
    price: 12990,
    image: "https://placehold.co/300x300/ffffff/000000?text=Samsung",
    description: "Стильные умные часы с мониторингом здоровья.",
  },
  {
    id: 3,
    title: "Рюкзак городской",
    price: 3490,
    image: "https://placehold.co/300x300/ffffff/000000?text=Bag",
    description: "Вместительный городской рюкзак.",
  },
  {
    id: 4,
    title: "Кроссовки Nike",
    price: 6990,
    image: "https://placehold.co/300x300/ffffff/000000?text=Nike",
    description: "Легкие и удобные кроссовки.",
  },
  {
    id: 5,
    title: "Футболка Adidas",
    price: 2490,
    image: "https://placehold.co/300x300/ffffff/000000?text=Adidas",
    description: "Спортивная футболка из дышащего материала.",
  },
  {
    id: 6,
    title: "Рюкзак Xiaomi",
    price: 4990,
    image: "https://placehold.co/300x300/ffffff/000000?text=Xiaomi",
    description: "Компактный городской рюкзак Xiaomi.",
  },
];

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <main style={styles.container}>
        <h1 style={styles.notFound}>Товар не найден</h1>
        <button style={styles.backButton} onClick={() => navigate("/")}>
          На главную
        </button>
      </main>
    );
  }

  return (
    <main style={styles.container}>
      <button style={styles.backButton} onClick={() => navigate("/")}>
        ← Назад в каталог
      </button>

      <section style={styles.card}>
        <img src={product.image} alt={product.title} style={styles.image} />

        <div style={styles.info}>
          <h1 style={styles.title}>{product.title}</h1>

          <p style={styles.description}>{product.description}</p>

          <p style={styles.price}>{product.price} ₽</p>

          <button
            type="button"
            style={styles.button}
            onClick={() => addToCart(product)}
          >
            В корзину
          </button>
        </div>
      </section>
    </main>
  );
}

const styles = {
  container: {
    backgroundColor: "#0f3460",
    minHeight: "100vh",
    padding: "30px",
  },
  backButton: {
    backgroundColor: "transparent",
    color: "#ffffff",
    border: "2px solid #ffffff",
    borderRadius: "8px",
    padding: "10px 16px",
    cursor: "pointer",
    fontSize: "16px",
    marginBottom: "30px",
  },
  card: {
    display: "flex",
    gap: "40px",
    backgroundColor: "#16213e",
    borderRadius: "16px",
    padding: "40px",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "300px",
    height: "300px",
    objectFit: "contain",
    borderRadius: "12px",
    backgroundColor: "#ffffff",
  },
  info: {
    flex: 1,
    minWidth: "260px",
  },
  title: {
    color: "#ffffff",
    fontSize: "32px",
    marginBottom: "16px",
  },
  description: {
    color: "#d1d5db",
    fontSize: "18px",
    lineHeight: "1.6",
    marginBottom: "20px",
  },
  price: {
    color: "#ff6b81",
    fontSize: "32px",
    fontWeight: "bold",
    marginBottom: "24px",
  },
  button: {
    backgroundColor: "#e94560",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    padding: "14px 28px",
    cursor: "pointer",
    fontSize: "18px",
  },
  notFound: {
    color: "#ffffff",
  },
};

export default ProductDetail;
