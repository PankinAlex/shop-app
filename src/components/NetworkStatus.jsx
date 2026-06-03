import React from 'react';
import useNetworkStatus from '../hooks/useNetworkStatus';

const NetworkStatus = () => {
  const isOnline = useNetworkStatus();

  return (
    <div style={{
      ...styles.badge,
      backgroundColor: isOnline ? '#2ecc71' : '#e74c3c',
    }}>
      <span style={styles.dot} />
      {isOnline ? 'Онлайн' : 'Офлайн'}
    </div>
  );
};

const styles = {
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '4px 12px',
    borderRadius: '20px',
    color: '#fff',
    fontSize: '13px',
    fontWeight: '600',
  },
  dot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: 'rgba(255,255,255,0.8)',
    display: 'inline-block',
  },
};

export default NetworkStatus;
