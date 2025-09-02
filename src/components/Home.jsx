import React from "react";
import Hero from "./Hero";
import ItemListContainer from "./ItemListContainer";

export default function Home() {
  return (
    <>
      <Hero />

          <section className="container-xl pb-5 text-center">
          <h2 
            className="fw-bold mb-4" 
            style={{ fontSize: "2.5rem", textDecoration: "underline" }}
          >
            🛍️ Productos ✨
          </h2>

          <div className="d-flex justify-content-center">
            <ItemListContainer saludo="" />
          </div>
        </section>


      <section className="py-5 bg-body-tertiary border-top">
        <div className="container-xl">
          <div className="row g-4 text-center">
            <div className="col-12 col-md-4">
              <div className="bg-white border rounded-4 shadow-sm p-4 h-100">
                <div className="fs-1 mb-2">🚚</div>
                <h6 className="mb-1">Envíos rápidos</h6>
                <small className="text-secondary">a todo el país</small>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="bg-white border rounded-4 shadow-sm p-4 h-100">
                <div className="fs-1 mb-2">🔁</div>
                <h6 className="mb-1">Cambios fáciles</h6>
                <small className="text-secondary">dentro de 10 días</small>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="bg-white border rounded-4 shadow-sm p-4 h-100">
                <div className="fs-1 mb-2">🔒</div>
                <h6 className="mb-1">Pago seguro</h6>
                <small className="text-secondary">datos protegidos</small>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

