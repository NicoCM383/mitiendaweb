import ItemCount from "./ItemCount";
import { Card, Button } from "react-bootstrap";

const ItemDetail = ({ detalle }) => {
  const onAdd = (cantidad) => {
    console.log(`Agregaste ${cantidad} unidades de ${detalle.name} al carrito`);
  };

  if (!detalle) {
    return <h2 className="text-center mt-5 text-danger">Producto no encontrado</h2>;
  }

  return (
    <div className="d-flex justify-content-center mt-4">
      <Card style={{ width: "22rem" }} className="shadow-sm p-3 text-center">
        <Card.Img
          variant="top"
          src={detalle.img}
          alt={detalle.name}
          style={{ height: "300px", objectFit: "cover" }}
        />
        <Card.Body>
          <Card.Title>{detalle.name}</Card.Title>
          <Card.Text>{detalle.description}</Card.Text>
          <Card.Text>
            <strong>Stock:</strong> {detalle.stock} unidades
          </Card.Text>
          <Card.Text className="fs-4 text-primary">
            <strong>${detalle.price},00</strong>
          </Card.Text>

          {/* Contador para agregar productos al carrito */}
          <ItemCount stock={detalle.stock} onAdd={onAdd} />

          <Button
            variant="success"
            className="mt-3 w-100"
            disabled={detalle.stock === 0}
          >
            Agregar al carrito
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
};

export default ItemDetail;
