import { useEffect, useState } from "react";
import ItemList from "./ItemList";
import { useParams } from "react-router-dom";
import {addDoc, collection, getDocs, query, where} from 'firebase/firestore'
import { db } from "../service/firebase"

const ItemListContainer = ({ saludo }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { category } = useParams();

   useEffect(()=>{
        setLoading(true)
        const productsCollection = category ? query(collection(db, "productos"), where("category", "==", category)) :collection(db, "productos")
        getDocs(productsCollection)
        .then((res)=>{
           const list = res.docs.map((doc)=>{
            return{
                id:doc.id,
                ...doc.data()
            }
           })
           setData(list)
        })
        .catch((error)=> console.log(error))
        .finally(()=> setLoading(false))
    },[category])
  return (
    <div>
      <h1>
        {saludo} {category ? category.toUpperCase() : ""}
      </h1>
      {loading ? (
        <p>Cargando productos...</p>
      ) : data.length > 0 ? (
        <ItemList data={data} />
      ) : (
        <p>No se encontraron productos para esta categoría.</p>
      )}
    </div>
  );
};

export default ItemListContainer;
