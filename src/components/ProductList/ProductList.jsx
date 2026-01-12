import { useState } from 'react';
import ProductCard from '../ProductCard/ProductCard';

const ProductList = () => {
  // Mi "estado" con la lista de productos
  const [products] = useState([
    { id: 1, name: 'Laptop Pro', price: 1200, img: "LaptopPro.png" },
    { id: 2, name: 'Mouse Gamer', price: 50, img: "MouseGamer.png" },
    { id: 3, name: 'Teclado Mecánico', price: 100, img: "TecladoMecanico.png" },
  ]);

  return (
    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
      {products.map(prod => (
        <ProductCard
          key={prod.id}
          name={prod.name}
          price={prod.price}
          image={prod.img}
        />
      ))}
    </div>
  );
};

export default ProductList;
