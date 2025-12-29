import { useCart } from "../hooks/useCart";
import { useNavigate } from "react-router-dom";
import "./styles/Checkout.css";

function Checkout() {
  const { cartItems, removeFromCart, clearCart, totalPrice } = useCart();
  const navigate = useNavigate();

  const handlePay = () => {
    alert("Pedido realizado con éxito");
    clearCart();
    navigate("/home");
  };

  return (
    <div className="checkout">
      <h2 className="checkout__title">Resumen del pedido</h2>

      {cartItems.length === 0 ? (
        <p>No hay productos en el carrito</p>
      ) : (
        <>
          <ul className="checkout__list">
            {cartItems.map((item) => (
              <li key={item.id} className="checkout__item">
                <span>
                  {item.title} × {item.quantity}
                </span>
                <span>{(item.price * item.quantity).toFixed(2)} €</span>
                <button
                  className="checkout__remove"
                  onClick={() => removeFromCart(item.id)}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>

          <div className="checkout__total">
            Total a pagar: <strong>{totalPrice.toFixed(2)} €</strong>
          </div>

          <button className="checkout__button" onClick={handlePay}>
            Pagar
          </button>
        </>
      )}
    </div>
  );
}

export default Checkout;



