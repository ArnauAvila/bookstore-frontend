import { useParams } from "react-router-dom";
import { books } from "../mocks/books";
import { useCart } from "../hooks/useCart";
import Cart from "../components/Cart";
import "./styles/BookDetail.css";

function BookDetail() {
  const { id } = useParams();
  const book = books.find((b) => b.id === Number(id));
  const { addToCart } = useCart();

  if (!book) return <p>Libro no encontrado</p>;

  return (
    <div className="book-detail">
      <Cart />

      {/* Imagen de ejemplo, puedes añadir un campo 'image' en los mocks */}
      <img
        src={book.image || "/placeholder-book.png"}
        alt={book.title}
        className="book-detail__image"
      />

      <h2 className="book-detail__title">{book.title}</h2>
      <p className="book-detail__author"><strong>Autor:</strong> {book.author}</p>
      <p className="book-detail__description">{book.description}</p>
      <p className="book-detail__price"><strong>Precio:</strong> {book.price} €</p>
      

      <button
        className="book-detail__button"
        onClick={() => addToCart(book)}
      >
        Añadir al carrito
      </button>
    </div>
  );
}

export default BookDetail;
