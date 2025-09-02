import React from "react";
import { NavLink } from "react-router-dom";

export default function Hero() {
  return (
    <header className="bg-light border-bottom">
      <div className="container-fluid px-0">
        <div className="text-center pt-5">
          <h1 className="display-4 fw-bold fst-italic m-0">Mi Tienda Web</h1>
        </div>

        <div className="row g-0 align-items-start py-4">
          <div className="col-12 col-lg-6 px-0 text-start">
            <h2 className="display-5 fw-bold mb-3">Bienvenidos!!!</h2>
           <NavLink
              to="/categories/ofertas"
              className="btn btn-primary btn-lg mt-3"
              style={{ marginLeft: "8rem" }}
            >
              Ver ofertas
            </NavLink>

            <div className="d-flex flex-wrap gap-2 mt-3">
              <NavLink
                to="/categories/nuevos"
                className="btn btn-outline-secondary rounded-pill px-4 py-2"
                style={{ marginLeft: "2rem" }}
              >
                Nuevos
              </NavLink>
              <NavLink
                to="/categories/mas vendidos"
                className="btn btn-outline-secondary rounded-pill px-4 py-2"
                style={{ marginLeft: "3rem" }}
              >
                Más vendidos
              </NavLink>
            </div>
          </div>
          <div className="col-12 col-lg-6 d-flex justify-content-center justify-content-lg-start px-0">
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <div style={{ }}>
                <img
                  src="/logo-shop2.png"
                  alt="Mi Tienda Web"
                  style={{ maxWidth: "80%", maxHeight: "80%", display: "block" }}
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
}


