import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import CartWidgetRIcons from './CartWidgetRIcons';
import { Link } from 'react-router-dom';

function NavBarBts() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary shadow-sm">
      <Container>
        {/* Logo alineado a la izquierda */}
        <Navbar.Brand as={Link} to="/">
          <img alt='logo' src='../logo-shop.png' style={{width:'8rem'}}/>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          
          {/* Links al centro */}
          <Nav className="me-auto d-flex align-items-center">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <NavDropdown title="Productos" id="basic-nav-dropdown">
              <NavDropdown.Item as={Link} to="/categories/nuevos">Nuevos</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item as={Link} to="/categories/mas%20vendidos">Más Vendidos</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item as={Link} to="/categories/ofertas">Ofertas</NavDropdown.Item>
            </NavDropdown>
          </Nav>

          {/* Carrito alineado a la derecha */}
          <CartWidgetRIcons />
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBarBts;




