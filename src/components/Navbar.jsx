import "../css/Navbar.css"
import CardWidget from "./CardWidget"

const Navbar = () => {
  return (
    <nav className='nav-container'>
      <a>
        <img alt='logo' src='../logo-shop2.png' className="logo" />
      </a>
      <a className="anchor-nav">Nuevos</a>
      <a className="anchor-nav">Más Vendidos</a>
      <a className="anchor-nav">Ofertas</a>
      <CardWidget/>
    </nav>
  )
}

export default Navbar

