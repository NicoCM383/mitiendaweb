import { useState } from 'react';
import { Button } from 'react-bootstrap';

const ItemCount = ({ stock, onAdd }) => {
  const [count, setCount] = useState(1);

  const sumar = () => {
    if (count < stock) setCount(count + 1);
  };

  const restar = () => {
    if (count > 1) setCount(count - 1);
  };

  const comprar = () => {
    onAdd(count);
  };

  return (
    <div className="d-flex flex-column align-items-center">
      <div className="d-flex align-items-center mb-2">
        <Button variant="danger" onClick={restar} disabled={count <= 1}>
          -
        </Button>
        <span className="px-3 fs-5">{count}</span>
        <Button variant="success" onClick={sumar} disabled={count >= stock}>
          +
        </Button>
      </div>

      <Button
        variant="primary"
        onClick={comprar}
        disabled={stock === 0}
      >
        Agregar {count} al carrito
      </Button>

      {stock === 0 && <p className="text-danger mt-2">Sin stock disponible</p>}
    </div>
  );
};

export default ItemCount;
