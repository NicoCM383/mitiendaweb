import React, { useContext, useMemo, useState } from "react";
import { CartContext } from "../context/CartContext";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../service/firebase";
import { Link } from "react-router-dom";

const initialBuyer = {
  name: "",
  lastname: "",
  address: "",
  email: "",
  confirmEmail: "",
  phone: "",
};

const emailRegex =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Checkout = () => {
  const { cart, cartTotal, clear } = useContext(CartContext);

  const [buyer, setBuyer] = useState(initialBuyer);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [submitError, setSubmitError] = useState("");

  const isCartEmpty = useMemo(() => !cart || cart.length === 0, [cart]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBuyer((prev) => ({ ...prev, [name]: value }));
  };

  const validate = (values) => {
    const err = {};
    if (!values.name.trim()) err.name = "Ingresá tu nombre.";
    if (!values.lastname.trim()) err.lastname = "Ingresá tu apellido.";
    if (!values.address.trim()) err.address = "Ingresá tu dirección.";
    if (!values.email.trim()) err.email = "Ingresá tu correo.";
    else if (!emailRegex.test(values.email)) err.email = "Correo inválido.";
    if (!values.confirmEmail.trim())
      err.confirmEmail = "Repetí tu correo.";
    else if (values.email !== values.confirmEmail)
      err.confirmEmail = "Los correos no coinciden.";
    if (values.phone && values.phone.length < 6)
      err.phone = "Teléfono demasiado corto.";
    return err;
  };

  const finalizarCompra = async (e) => {
    e.preventDefault();
    setSubmitError("");
    const v = validate(buyer);
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    if (isCartEmpty) {
      setSubmitError("Tu carrito está vacío.");
      return;
    }

    setSubmitting(true);
    try {
      const order = {
        comprador: {
          name: buyer.name.trim(),
          lastname: buyer.lastname.trim(),
          address: buyer.address.trim(),
          email: buyer.email.trim(),
          phone: buyer.phone.trim(),
        },
        compras: cart,
        total: cartTotal(),
        date: serverTimestamp(),
      };

      const ventasRef = collection(db, "orders");
      const res = await addDoc(ventasRef, order);

      setOrderId(res.id);
      clear();
      setBuyer(initialBuyer);
    } catch (err) {
      console.error(err);
      setSubmitError("Ocurrió un error al procesar tu compra. Probá de nuevo.");
    } finally {
      setSubmitting(false);
    }
  };

  if (orderId) {
  return (
    <div className="container d-flex justify-content-center align-items-center py-5">
      <div className="card shadow-lg p-4 text-center" style={{ maxWidth: 500 }}>
        <h2 className="fw-bold text-success mb-3">
          ✅ ¡Compra realizada con éxito! 🥳
        </h2>

        <p className="mb-2">
          Guardá este <strong>ID de compra</strong> para seguimiento:
        </p>

        <div className="alert alert-light border fw-bold mb-3">
          {orderId}
          <button
            className="btn btn-sm btn-outline-secondary ms-2"
            onClick={() => {
              navigator.clipboard.writeText(orderId);
              alert("ID copiado al portapapeles 📋");
            }}
          >
            Copiar
          </button>
        </div>

        <Link className="btn btn-dark w-100" to="/">
          🛒 Volver a comprar
        </Link>
      </div>
    </div>
  );
}


  return (
    <div className="container py-4" style={{ maxWidth: 560 }}>
      <h1 className="fw-bold mb-4">Completá tus datos</h1>

      {isCartEmpty && (
        <div className="alert alert-warning" role="alert">
          Tu carrito está vacío. Agregá productos para continuar.
        </div>
      )}

      {submitError && (
        <div className="alert alert-danger" role="alert">
          {submitError}
        </div>
      )}

      <form onSubmit={finalizarCompra} noValidate>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Nombre
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
            placeholder=""
            value={buyer.name}
            onChange={handleChange}
            autoComplete="given-name"
            required
          />
          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="lastname" className="form-label">
            Apellido
          </label>
          <input
            id="lastname"
            name="lastname"
            type="text"
            className={`form-control ${errors.lastname ? "is-invalid" : ""}`}
            placeholder=""
            value={buyer.lastname}
            onChange={handleChange}
            autoComplete="family-name"
            required
          />
          {errors.lastname && (
            <div className="invalid-feedback">{errors.lastname}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="address" className="form-label">
            Dirección
          </label>
          <input
            id="address"
            name="address"
            type="text"
            className={`form-control ${errors.address ? "is-invalid" : ""}`}
            placeholder=""
            value={buyer.address}
            onChange={handleChange}
            autoComplete="street-address"
            required
          />
          {errors.address && (
            <div className="invalid-feedback">{errors.address}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Correo electrónico
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            placeholder=""
            value={buyer.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
          {errors.email && <div className="invalid-feedback">{errors.email}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="confirmEmail" className="form-label">
            Repetir correo
          </label>
          <input
            id="confirmEmail"
            name="confirmEmail"
            type="email"
            inputMode="email"
            className={`form-control ${
              errors.confirmEmail ? "is-invalid" : ""
            }`}
            placeholder=""
            value={buyer.confirmEmail}
            onChange={handleChange}
            autoComplete="email"
            required
          />
          {errors.confirmEmail && (
            <div className="invalid-feedback">{errors.confirmEmail}</div>
          )}
        </div>

        <div className="mb-4">
          <label htmlFor="phone" className="form-label">
            Teléfono (opcional)
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            className={`form-control ${errors.phone ? "is-invalid" : ""}`}
            placeholder=""
            value={buyer.phone}
            onChange={handleChange}
            autoComplete="tel"
          />
          {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
        </div>

        <button
          className="btn btn-success w-100"
          type="submit"
          disabled={submitting || isCartEmpty}
        >
          {submitting ? "Procesando..." : "Finalizar compra"}
        </button>
      </form>
      <div className="mt-4 small text-muted">
        Total a pagar: <strong>${cartTotal().toLocaleString()}</strong>
      </div>
    </div>
  );
};

export default Checkout;
