import { Link } from "react-router-dom";
import "./styles/Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header__container">

        {/* Logo */}
        <div className="header__logo">
          <Link to="/home" className="header__logo-link">
             <span className="header__logo-main">Relatos</span>
             <span className="header__logo-sub">de Papel</span>
          </Link>
        </div>

        {/* Navegación principal */}
        <nav className="header__nav">
            <Link to="/home" className="header__nav-item">Inicio</Link>
            <Link to="/departments" className="header__nav-item">Géneros</Link>
            <Link to="/departments" className="header__nav-item">Los más vendidos</Link>
            </nav>

        {/* Acciones */}
        <div className="header__actions">
          <Link to="/orders" className="header__action header__cart">
            <span className="header__action-top">Mis</span>
            <span className="header__action-bottom">Pedidos</span>
          </Link>

          <Link to="/checkout" className="header__action header__cart">
            <span className="header__action-top">Mi</span>
            <span className="header__action-bottom">Carrito</span>
          </Link>
        </div>

      </div>
    </header>
  );
}

export default Header;
