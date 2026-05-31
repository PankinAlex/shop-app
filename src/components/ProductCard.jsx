import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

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
