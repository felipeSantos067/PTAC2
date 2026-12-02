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
    setLoans((prev) => {
      if (prev.some((b) => b.id === book.id)) return prev;
      eventBus.emit(`Emprestado: ${book.title}`);
      return [...prev, book];
    });
  }

  function handleReturn(book) {
    setLoans((prev) => prev.filter((b) => b.id !== book.id));
    eventBus.emit(`Devolvido: ${book.title}`);
  }

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <Header count={loans.length} dark={dark} onToggleDark={() => setDark((d) => !d)} />

        <main className="mx-auto grid max-w-5xl grid-cols-1 gap-6 p-4 md:grid-cols-3">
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
