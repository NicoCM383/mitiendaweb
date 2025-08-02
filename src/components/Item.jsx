import React from 'react';
import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Item = ({ prod }) => {
  return (
    <Card 
      style={{ width: '18rem', margin: 10, minHeight: '480px' }} 
      className="shadow-sm d-flex flex-column"
    >
      <Card.Img 
        variant="top" 
        src={prod.img} 
        alt={prod.name}
        style={{ height: '300px', objectFit: 'cover' }} 
      />
      
      <Card.Body className="d-flex flex-column justify-content-between">
        <div>
          <Card.Title>{prod.name}</Card.Title>
          <Card.Text className="fw-bold text-success">
            ${prod.price},00
          </Card.Text>
        </div>

        <Link className="btn btn-primary mt-2" to={`/item/${prod.id}`}>
          Ver más
        </Link>
      </Card.Body>
    </Card>
  );
};

export default Item;

