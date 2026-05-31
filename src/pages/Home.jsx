import React, { useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useFavourites } from "../context/FavouritesContext";

// Вынесено ЗА пределы компонента — не пересоздаётся при каждом рендере
const products = [
  {
    id: 1,
    title: "Наушники Sony",
    price: 8990,
    image: "https://placehold.co/180x180/ffffff/000000?text=Sony",
    description: "Отличные беспроводные наушники с шумоподавлением.",
  },
  {
    id: 2,
    title: "Умные часы Samsung",
    price: 12990,
    image: "https://placehold.co/180x180/ffffff/000000?text=Samsung",
    description: "Стильные умные часы с мониторингом здоровья.",
  },
  {
    id: 3,
    title: "Рюкзак городской",
    price: 3490,
    image: "https://placehold.co/180x180/ffffff/000000?text=Bag",
    description: "Вместительный городской рюкзак.",
  },
  {
    id: 4,
    title: "Кроссовки Nike",
    price: 6990,
    image: "https://placehold.co/180x180/ffffff/000000?text=Nike",
    description: "Легкие и удобные кроссовки.",
  },
  {
    id: 5,
    title: "Футболка Adidas",
    price: 2490,
    image: "https://placehold.co/180x180/ffffff/000000?text=Adidas",
    description: "Спортивная футболка из дышащего материала.",
  },
  {
    id: 6,
    title: "Рюкзак Xiaomi",
    price: 4990,
    image: "https://placehold.co/180x180/ffffff/000000?text=Xiaomi",
    description: "Компактный городской рюкзак Xiaomi.",
  },
];

// Отдельный мемоизированный компонент карточки
const ProductCard = React.memo(function ProductCard({
  product,
  onOpen,
  onAddToCart,
  onToggleFavourite,
  favourite,
}) {
  return (
    <article
      style={styles.card}
      onClick={() => onOpen(product.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter") onOpen(product.id);
      }}
    >
      <img src={product.image} alt={product.title} style={styles.image} />
      <h2 style={styles.title}>{product.title}</h2>
      <p style={styles.description}>{product.description}</p>
      <p style={styles.price}>{product.price} ₽</p>

      <button
        type="button"
        style={styles.button}
        onClick={(event) => onAddToCart(event, product)}
      >
        В корзину
      </button>

      <button
        type="button"
        style={{
          ...styles.favouriteButton,
          backgroundColor: favourite ? "#16a34a" : "#334155",
        }}
        onClick={(event) => onToggleFavourite(event, product)}
      >
        {favourite ? "В избранном" : "В избранное"}
      </button>
    </article>
  );
});

function Home() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToFavourites, removeFromFavourites, isFavourite } = useFavourites();

  // useCallback — функции не пересоздаются при каждом рендере
  const openProduct = useCallback((id) => {
    navigate("/product/" + id);
  }, [navigate]);

  const handleAddToCart = useCallback((event, product) => {
    event.stopPropagation();
    addToCart(product);
  }, [addToCart]);

  const handleToggleFavourites = useCallback((event, product) => {
    event.stopPropagation();
    if (isFavourite(product.id)) {
      removeFromFavourites(product.id);
    } else {
      addToFavourites(product);
    }
  }, [isFavourite, removeFromFavourites, addToFavourites]);

  // useMemo — список карточек не пересчитывается без нужды
  const productCards = useMemo(() =>
    products.map((product) => (
      <ProductCard
        key={product.id}
        product={product}
        onOpen={openProduct}
        onAddToCart={handleAddToCart}
        onToggleFavourite={handleToggleFavourites}
        favourite={isFavourite(product.id)}
      />
    )),
    [openProduct, handleAddToCart, handleToggleFavourites, isFavourite]
  );

  return (
    <main style={styles.container}>
      <h1 style={styles.heading}>Каталог товаров</h1>
      <div style={styles.grid}>
        {productCards}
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
  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#16213e",
    borderRadius: "12px",
    padding: "16px",
    width: "220px",
    minHeight: "420px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
  },
  image: {
    width: "180px",
    height: "180px",
    objectFit: "contain",
    borderRadius: "8px",
    backgroundColor: "#ffffff",
  },
  title: {
    color: "#ffffff",
    fontSize: "17px",
    textAlign: "center",
    margin: "4px 0",
  },
  description: {
    color: "#d1d5db",
    fontSize: "13px",
    textAlign: "center",
    minHeight: "38px",
    margin: 0,
  },
  price: {
    color: "#ff6b81",
    fontWeight: "bold",
    fontSize: "18px",
    margin: "4px 0",
  },
  button: {
    marginTop: "auto",
    backgroundColor: "#e94560",
    color: "#ffffff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    width: "100%",
    fontSize: "15px",
  },
  favouriteButton: {
    backgroundColor: "#334155",
    color: "#ffffff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    width: "100%",
    fontSize: "15px",
  },
};

export default Home;
