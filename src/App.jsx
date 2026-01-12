import { useState } from 'react';

import ProductList from './components/ProductList/ProductList';

function App() {
  
  const [cart, setCart] = useState(0);

  const navbarStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 20px',
    backgroundColor: '#282c34',
    color: 'white',
    marginBottom: '20px'
  };

  return (
    <div>
      {/* Header */}
      <nav style={navbarStyle}>
        <h1>HIARU. 📱 🎮 🚀</h1>
        <p>Carrito: 🛒 {cart} ítems</p>
      </nav>

      {/* Contenido principal */}
      <main style={{ padding: '20px' }}>
        <h2>Nuestros Productos</h2>
        <p> Conoce los productos que tenemos para ti.</p>

        {/* Aquí se renderiza la lista */}
        <ProductList />
      </main>

      <footer style={{ textAlign: 'center', marginTop: '40px', color: 'gray' }}>
        <p>© 2024 - Proyecto Estudiante Fullstack</p>
      </footer>
    </div>
  );
}

export default App;
