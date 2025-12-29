import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./styles/Landing.css";

function Landing() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/home");
    }, 5000);

    // Limpieza del timer
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="landing">
      <h1 className="landing__title">Bienvenido a Relatos de Papel</h1>
      <p className="landing__subtitle">Serás redirigido automáticamente a la página principal...</p>
    </div>
  );
}

export default Landing;
