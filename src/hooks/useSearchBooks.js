import { useState } from "react";

export function useSearchBooks(initialBooks) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredBooks = initialBooks.filter((book) =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return { searchTerm, setSearchTerm, filteredBooks };
}


