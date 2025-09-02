import React from "react";
import { Link } from "react-router-dom";

const EmptyCart = () => {
  return (
    <section
      className="container py-5 d-flex align-items-center justify-content-center"
      style={{ minHeight: "65vh" }}
    >
      <div
        className="text-center bg-white border rounded-4 shadow-sm p-5"
        style={{ maxWidth: 680 }}
      >
        <div
          className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4"
          style={{ width: 96, height: 96, background: "#f1f3f5" }}
          aria-hidden="true"
        >
          <span style={{ fontSize: 40 }}>🛒</span>
        </div>

        <h1 className="h2 fw-bold mb-2">Tu carrito está vacío</h1>
        <p className="lead text-muted mb-4">
          Te invitamos a ver nuestros productos y descubrir las mejores ofertas.
        </p>

        <Link to="/" className="btn btn-dark btn-lg px-4 empty-cart-cta">
          Ir a comprar
        </Link>
      </div>
    </section>
  );
};

export default EmptyCart;
