import Button from '../Button/Button';

const ProductCard = ({ name, price, image }) => {
  const cardStyle = {
    border: '1px solid #ddd',
    padding: '20px',
    width: '200px',
    textAlign: 'center'
  };

  return (
    <div style={cardStyle}>
      <img src={image} alt={name} style={{ width: '100%' }} />
      <h3>{name}</h3>
      <p>${price}</p>
      {/* Reutilizo componente Button */}
      <Button onClick={() => alert(`Agregado: ${name}`)}>
        Añadir al carrito
      </Button>
    </div>
  );
};

export default ProductCard;
