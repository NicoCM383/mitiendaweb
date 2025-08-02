import { useEffect, useState } from "react";
import { getProducts } from "../mock/AsyncService";
import ItemList from "./ItemList";
import { useParams } from "react-router-dom";
import Input from "./Input";

const ItemListContainer = ({ saludo }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { category } = useParams();

  useEffect(() => {
    setLoading(true);
    getProducts()
      .then((res) => {
        if (category) {
          // Filtrar por categoría (normalizando espacios y mayúsculas)
          const filtered = res.filter(
            (prod) => prod.category.toLowerCase() === category.toLowerCase()
          );
          setData(filtered);
        } else {
          // Si no hay categoría, mostrar todos
          setData(res);
        }
      })
      .catch((error) => console.error("Error cargando productos:", error))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <div>
      <Input />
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
