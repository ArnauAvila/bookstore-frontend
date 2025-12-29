import { Link } from "react-router-dom";
import "./styles/ComingSoon.css";

function ComingSoon() {
  return (
    <div className="coming-soon">
      <h1 className="coming-soon__title">Página en proceso de construcción</h1>
      <p className="coming-soon__text">
        Esta funcionalidad estará disponible próximamente.
      </p>

      <Link to="/home" className="coming-soon__button">
        Volver a inicio
      </Link>
    </div>
  );
}

export default ComingSoon;
