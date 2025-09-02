import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import { Card, Button } from "react-bootstrap";

const CartView = () => {
  const { cart, clear, removeItem, cartTotal } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="text-center mt-5">
        <h2 className="mb-4">Tu carrito está vacío 🛒</h2>
        <Link to="/" className="btn btn-primary">Ir a comprar</Link>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Tu carrito</h1>

      <div className="d-flex flex-column gap-3">
        {cart.map((compra) => (
          <Card key={compra.id} className="shadow-sm">
              <Card.Body className="position-relative">
                <div className="row">
                  <div className="col-12">
                    <h4 className="text-center mb-4">{compra.name}</h4>
                  </div>
                </div>
                    <div className="row g-3">
                      <div className="col-12 col-md-2 d-flex justify-content-center">
                        <img
                          src={compra.img}
                          alt={compra.name}
                          className="img-fluid"
                          style={{ width: "11rem", height: "11rem", objectFit: "contain" }}
                        />
                      </div>
                      <div className="col-12 col-md-10">
                        <div className="d-flex flex-column flex-md-row align-items-center">
                          <div className="flex-grow-1 w-100">
                            <div className="row g-3 text-center align-items-stretch">
                              <div className="col-12 col-md-4">
                                <div className="border rounded p-3 h-100">
                                  <div className="text-muted">Precio</div>
                                  <div className="fs-5 fw-semibold">${compra.price},00</div>
                                </div>
                              </div>
                              <div className="col-12 col-md-4">
                                <div className="border rounded p-3 h-100">
                                  <div className="text-muted">Unidades</div>
                                  <div className="fs-5 fw-semibold">{compra.quantity}</div>
                                </div>
                              </div>
                              <div className="col-12 col-md-4">
                                <div className="border rounded p-3 h-100">
                                  <div className="text-muted">Subtotal</div>
                                  <div className="fs-5 fw-bold text-success">
                                    ${compra.price * compra.quantity},00
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <button
                            className="btn btn-danger ms-md-3 mt-3 mt-md-0 align-self-md-center"
                            onClick={() => removeItem(compra.id)}
                          >
                            X
                          </button>
                        </div>
                      </div>
                    </div>


              </Card.Body>
            </Card>

        ))}
      </div>

      <div className="text-end mt-4">
        <h4 className="fw-bold">Total a pagar: ${cartTotal()},00</h4>
        <div className="mt-3 d-flex gap-2 justify-content-end">
          <Button variant="danger" onClick={clear}>Borrar Carrito</Button>
          <Link className="btn btn-success" to="/checkout">Terminar Compra</Link>
        </div>
      </div>
    </div>
  );
};

export default CartView;

