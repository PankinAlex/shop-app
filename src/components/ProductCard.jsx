import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useFavourites } from '../context/FavouritesContext';

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { toggleFavourite, isFavourite } = useFavourites();
  const navigate = useNavigate();

  const favourite = isFavourite(product.id);

  return (
    <div style={styles.card}>
      <img
        src={product.image}
        alt={product.title}
        style={styles.image}
        onClick={() => navigate(`/product/${product.id}`)}
      />
      <h3
        style={styles.title}
        onClick={() => navigate(`/product/${product.id}`)}
      >
        {product.title}
      </h3>
      <p style={styles.price}>{product.price} ₽</p>
      <button style={styles.btn} onClick={() => addToCart(product)}>
        🛒 В корзину
      </button>
      <button
        style={{
          ...styles.btn,
          backgroundColor: favourite ? '#c0392b' : '#0f3460',
        }}
        onClick={() => toggleFavourite(product)}
      >
        {favourite ? '❤️ В избранном' : '🤍 В избранное'}
      </button>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: '#16213e',
    borderRadius: '12px',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
    width: '180px',
  },
  image: {
    width: '120px',
    height: '120px',
    objectFit: 'contain',
    cursor: 'pointer',
    borderRadius: '8px',
  },
  title: {
    color: '#fff',
    fontSize: '14px',
    textAlign: 'center',
    cursor: 'pointer',
    margin: 0,
  },
  price: {
    color: '#e94560',
    fontWeight: 'bold',
    fontSize: '16px',
    margin: 0,
  },
  btn: {
    backgroundColor: '#e94560',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    padding: '8px 16px',
    cursor: 'pointer',
    fontSize: '14px',
    width: '100%',
  },
};

export default ProductCard;
