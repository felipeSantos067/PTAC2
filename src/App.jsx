import { useState } from "react";
import { books, genres } from "./data/books";
import { eventBus } from "./lib/eventBus";
import { Header } from "./components/Header";
import { FilterBar } from "./components/FilterBar";
import { BookGrid } from "./components/BookGrid";
import { LoanPanel } from "./components/LoanPanel";
import { ReservationForm } from "./components/ReservationForm";
import { ActivityPanel } from "./components/ActivityPanel";
import { Footer } from "./components/Footer";

export default function App() {
  const [genre, setGenre] = useState("Todos");
  const [loans, setLoans] = useState([]);
  const [dark, setDark] = useState(false);

  const visibleBooks = genre === "Todos" ? books : books.filter((b) => b.genre === genre);
  const loanedIds = loans.map((b) => b.id);

  function handleLoan(book) {
    if (!book.available) return;
    if (loans.some((b) => b.id === book.id)) return;

    setLoans((prev) => [...prev, book]);
    eventBus.emit(`Emprestado: ${book.title}`);
  }

  function handleReturn(book) {
    setLoans((prev) => prev.filter((b) => b.id !== book.id));
    eventBus.emit(`Devolvido: ${book.title}`);
  }

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-gray-50 text-gray-900 transition-colors dark:bg-zinc-950 dark:text-zinc-100">
        <Header count={loans.length} dark={dark} onToggleDark={() => setDark((d) => !d)} />

        <main className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-4 py-6 md:grid-cols-3">
          <div className="space-y-4 md:col-span-2">
            <FilterBar genres={genres} selected={genre} onSelect={setGenre} />
            <BookGrid books={visibleBooks} loanedIds={loanedIds} onLoan={handleLoan} />
          </div>

          <aside className="space-y-4">
            <LoanPanel loans={loans} onReturn={handleReturn} />
            <ReservationForm />
            <ActivityPanel />
          </aside>
        </main>

        <Footer />
      </div>
    </div>
  );
}
