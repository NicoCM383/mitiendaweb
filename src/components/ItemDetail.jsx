import ItemCount from "./ItemCount";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Card, Button } from "react-bootstrap";
import { NavLink, useNavigate } from "react-router-dom";

const ItemDetail = ({ detalle }) => {
  const { addItem, cart } = useContext(CartContext);
  const navigate = useNavigate();

  const onAdd = (cantidad) => {
    console.log(`Compraste ${cantidad} de productos`);
    addItem(detalle, cantidad);

    navigate("/cart");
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

          <ItemCount stock={detalle.stock} onAdd={onAdd} />

          <NavLink to="/" style={{ textDecoration: "none" }}>
            <Button className="mt-3 bg-black text-white border-0">
              Volver al Home
            </Button>
          </NavLink>
        </Card.Body>
      </Card>
    </div>
  );
};

export default ItemDetail;


