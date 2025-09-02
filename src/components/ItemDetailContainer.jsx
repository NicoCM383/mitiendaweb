import React, { useEffect, useState } from 'react';
import ItemDetail from './ItemDetail';
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Spinner } from 'react-bootstrap';
import { collection, doc, getDoc } from 'firebase/firestore'
import { db } from '../service/firebase'

const ItemDetailContainer = () => {
  const [detalle, setDetalle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [invalid, setInvalid]= useState(null)
  const { id } = useParams();

    useEffect(()=>{
      setLoading(true)
      const docRef= doc(db, "productos", id)
      getDoc(docRef)
      .then((res)=>{
        if(res.data()){
          setDetalle({id:res.id, ...res.data()})
        }else{
          setInvalid(true)
        }
      })
      .catch((error)=> console.log(error))
      .finally(()=> setLoading(false))
      
    },[id])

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
  <>
    <h2 className="text-center mt-5 text-danger">Producto no encontrado</h2>
    <Link className="btn btn-dark" to="/">Volver a Home</Link>
  </>
);
};

export default ItemDetailContainer;
