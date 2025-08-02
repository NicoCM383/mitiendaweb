import Item from './Item';

const ItemList = ({ data }) => {
  if (!data || data.length === 0) {
    return <p className="text-center mt-4">No hay productos para mostrar.</p>;
  }

  return (
    <div className="d-flex justify-content-center align-items-start flex-wrap gap-4">
      {data.map((prod) => (
        <Item key={prod.id} prod={prod} />
      ))}
    </div>
  );
};

export default ItemList;
