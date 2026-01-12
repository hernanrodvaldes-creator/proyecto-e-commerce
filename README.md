E-commerce Componentes Custom - React

Este es mi primer proyecto de la clase de Programación Fullstack, enfocado en el diseño e implementación de componentes reutilizables utilizando React.

## Objetivo del Proyecto
El objetivo principal es demostrar la comprensión del modelo de componentes de React, aplicando buenas prácticas como:
-  Uso de "Props" para pasar datos entre componentes.
- "Composición" de componentes.
- Manejo de "Estado" (`useState`) para la lógica de la tienda.
- Organización de carpetas clara y escalable.

----

## Estructura del Proyecto

La arquitectura se basa en la separación de responsabilidades:

  - App.jsx: El "corazón" de la aplicación donde se integran todas las piezas.
  - ProductList: Componente contenedor que gestiona el estado de los productos y los recorre.
  - ProductCard: Componente visual que recibe información del producto y la muestra.
  - Button: Un componente 100% reutilizable que cambia de estilo según la propiedad `variant`.

---
