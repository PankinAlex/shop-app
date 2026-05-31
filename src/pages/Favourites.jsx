import { useNavigate } from "react-router-dom";
import { useFavourites } from "../context/FavouritesContext.jsx";

function Favourites() {
  const navigate = useNavigate();
  const { favourites, removeFromFavourites } = useFavourites();

  if (favourites.length === 0) {
    return (
      <main style={styles.page}>
        <h1 style={styles.title}>Избранное</h1>
        <p style={styles.emptyText}>В избранном пока ничего нет.</p>
      </main>
    );
  }

  return (
    <main style={styles.page}>
      <h1 style={styles.title}>Избранное</h1>

      <div style={styles.grid}>
        {favourites.map((product) => (
          <article
            key={product.id}
            style={styles.card}
            onClick={() => navigate(`/product/${product.id}`)}
          >
            <img
              src={product.image}
              alt={product.title}
              style={styles.image}
            />

            <h2 style={styles.productTitle}>{product.title}</h2>

            <p style={styles.description}>{product.description}</p>

            <p style={styles.price}>{product.price} ₽</p>

            <button
              type="button"
              style={styles.button}
              onClick={(event) => {
                event.stopPropagation();
                removeFromFavourites(product.id);
              }}
            >
              Удалить из избранного
            </button>
          </article>
        ))}
      </div>
    </main>
  );
}

const styles = {
  page: {
    padding: "30px",
    minHeight: "100vh",
    backgroundColor: "#111827",
    color: "#f9fafb",
  },

  title: {
    marginBottom: "24px",
    fontSize: "32px",
  },

  emptyText: {
    fontSize: "18px",
    color: "#d1d5db",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "20px",
  },

  card: {
    backgroundColor: "#1f2937",
    borderRadius: "16px",
    padding: "18px",
    cursor: "pointer",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.25)",
  },

  image: {
    width: "100%",
    height: "180px",
    objectFit: "contain",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    marginBottom: "14px",
  },

  productTitle: {
    fontSize: "18px",
    marginBottom: "10px",
  },

  description: {
    fontSize: "14px",
    color: "#d1d5db",
    minHeight: "44px",
  },

  price: {
    fontSize: "20px",
    fontWeight: "700",
    marginTop: "12px",
    marginBottom: "14px",
  },

  button: {
    width: "100%",
    padding: "10px 14px",
    border: "none",
    borderRadius: "10px",
    backgroundColor: "#ef4444",
    color: "#ffffff",
    fontWeight: "700",
    cursor: "pointer",
  },
};

export default Favourites;
