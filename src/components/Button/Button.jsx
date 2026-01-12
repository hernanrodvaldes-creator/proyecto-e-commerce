// Usamos 'children' para que el texto del botón sea lo que pongamos dentro de las etiquetas
const Button = ({ children, onClick, variant = 'primary' }) => {
  const buttonStyle = {
    backgroundColor: variant === 'primary' ? '#007bff' : '#6c757d',
    color: 'white',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  };

  return (
    <button style={buttonStyle} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
