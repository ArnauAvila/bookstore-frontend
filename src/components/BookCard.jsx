import { useNavigate } from "react-router-dom";
import "./styles/BookCard.css";

function BookCard({ book }) {
  const navigate = useNavigate();

  const handleClick = () => navigate(`/book/${book.id}`);

  return (
    <div className="book-card" onClick={handleClick}>
      <h3 className="book-card__title">{book.title}</h3>
      <p className="book-card__author">{book.author}</p>
      <p className="book-card__price">{book.price} €</p>
    </div>
  );
}

export default BookCard;
