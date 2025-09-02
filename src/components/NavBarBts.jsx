import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import CartWidgetRIcons from './CartWidgetRIcons';
import { NavLink } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function NavBarBts() {
  const { cart } = useContext(CartContext);

  return (
    <Navbar expand="lg" bg="dark" data-bs-theme="dark" className="shadow-sm">
      <Container className="d-flex align-items-center">
        <Navbar.Brand as={NavLink} to='/' className="d-flex align-items-center">
          <img
            alt='logo'
            src='../logo-shop.png'
            style={{ width: '8rem' }}
            className="d-inline-block align-top"
          />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto d-flex align-items-center">
            <Nav.Link as={NavLink} to='/'>Home</Nav.Link>

            <NavDropdown title="Productos" id="basic-nav-dropdown" menuVariant="dark">
              <NavDropdown.Item as={NavLink} to='/categories/nuevos'>Nuevos</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item as={NavLink} to='/categories/mas vendidos'>Más Vendidos</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item as={NavLink} to='/categories/ofertas'>Ofertas</NavDropdown.Item>
            </NavDropdown>
          </Nav>

          {cart.length > 0 && (
            <NavLink to='/cart' className="text-white text-decoration-none">
              <CartWidgetRIcons />
            </NavLink>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBarBts;




