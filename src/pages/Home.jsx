import { books } from "../mocks/books";
import BookCard from "../components/BookCard";
import { useSearchBooks } from "../hooks/useSearchBooks";
import Cart from "../components/Cart";
import "./styles/Home.css";

function Home() {
  const { searchTerm, setSearchTerm, filteredBooks } = useSearchBooks(books);

  return (
    <div className="home">
      <div>
        <Cart />
      </div>

      <h2 className="home__title">Inicio</h2>

      <div className="home__search-bar">
        <input
          type="text"
          placeholder="Buscar por título..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="home__search-input"
        />
      </div>

      <div className="home__books">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => <BookCard key={book.id} book={book} />)
        ) : (
          <p className="home__no-books">No se encontraron libros</p>
        )}
      </div>
    </div>
  );
}

export default Home;

