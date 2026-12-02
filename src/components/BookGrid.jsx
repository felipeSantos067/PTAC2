import { BookCard } from "./BookCard";

export function BookGrid({ books, loanedIds, onLoan }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          loaned={loanedIds.includes(book.id)}
          onLoan={onLoan}
        />
      ))}
    </div>
  );
}
