import { BsCart4 } from "react-icons/bs";
import Badge from 'react-bootstrap/Badge';

const CartWidgetRIcons = () => {
  console.log('soycartwidget');
  
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
      <BsCart4 fontSize={'1.6rem'} />
      <Badge bg="danger">5</Badge>
      <span style={{ fontSize: '1.6rem' }}>🛒</span>
    </div>
  );
};

export default CartWidgetRIcons;



