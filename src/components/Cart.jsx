import { useCart } from "../hooks/useCart";
import { useNavigate } from "react-router-dom";
import "./styles/Cart.css";

function Cart() {
  const { cartItems, removeFromCart, totalPrice } = useCart();
  const navigate = useNavigate();

  return (
    <div className="cart">
      <h3 className="cart__title">Carrito ({cartItems.length})</h3>

      {cartItems.length === 0 ? (
        <p className="cart__empty">El carrito está vacío</p>
      ) : (
        <>
          <ul className="cart__list">
            {cartItems.map((item) => (
              <li key={item.id} className="cart__item">
                <span>
                  {item.title} × {item.quantity}
                </span>
                <span>{(item.price * item.quantity).toFixed(2)} €</span>
                <button
                  className="cart__button"
                  onClick={() => removeFromCart(item.id)}
                >
                  −
                </button>
              </li>
            ))}
          </ul>

          <div className="cart__total">
            Total: <strong>{totalPrice.toFixed(2)} €</strong>
          </div>

          <button className="cart__checkout" onClick={() => navigate("/checkout")}>
            Finalizar compra
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
