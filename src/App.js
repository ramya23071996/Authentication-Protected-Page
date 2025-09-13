import React, { useState } from 'react';
import ProtectedPage from './components/ProtectedPage';
import withAuthProtection from './hoc/withAuthProtection';

const styles = {
  container: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    maxWidth: '600px',
    margin: '40px auto',
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    textAlign: 'center',
    backgroundColor: '#f9f9f9',
  },
  header: {
    marginBottom: '24px',
    fontSize: '1.8rem',
    color: '#333',
  },
  buttons: {
    marginBottom: '20px',
  },
  button: {
    backgroundColor: '#007bff',
    border: 'none',
    color: '#fff',
    padding: '10px 18px',
    margin: '0 6px',
    fontSize: '1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
  accessDenied: {
    color: '#e74c3c',
    fontWeight: '600',
    fontSize: '1.2rem',
    marginTop: '40px',
  },
};

function App() {
  const [auth, setAuth] = useState(!!localStorage.getItem('token'));

  const handleLogin = () => {
    localStorage.setItem('token', 'dummy-token');
    setAuth(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setAuth(false);
  };

  const ProtectedPageWithAuth = withAuthProtection(ProtectedPage);

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Authentication Protected Page Demo</h1>
      <div style={styles.buttons}>
        <button style={styles.button} onClick={handleLogin}>Login</button>
        <button style={styles.button} onClick={handleLogout}>Logout</button>
      </div>
      <ProtectedPageWithAuth />
    </div>
  );
}

export default App;
