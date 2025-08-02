import React, { useEffect, useState } from 'react';
import { getOneProduct } from '../mock/AsyncService';
import ItemDetail from './ItemDetail';
import { useParams } from 'react-router-dom';
import { Spinner } from 'react-bootstrap';

const ItemDetailContainer = () => {
  const [detalle, setDetalle] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    getOneProduct(id)
      .then((res) => {
        setDetalle(res);
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center mt-5">
        <Spinner animation="border" variant="primary" />
        <span className="ms-2">Cargando producto...</span>
      </div>
    );
  }

  return detalle ? (
    <ItemDetail detalle={detalle} />
  ) : (
    <h2 className="text-center mt-5 text-danger">Producto no encontrado</h2>
  );
};

export default ItemDetailContainer;
