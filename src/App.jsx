import { useCallback, useMemo, useState } from 'react'
import BookForm from './components/BookForm.jsx'
import BookTable from './components/BookTable.jsx'
import { loadBooks, newBookId, saveBooks } from './services/booksStorage.js'
import './App.css'

export default function App() {
  const [books, setBooks] = useState(() => loadBooks())
  const [editingBook, setEditingBook] = useState(null)

  const persist = useCallback((next) => {
    setBooks(next)
    saveBooks(next)
  }, [])

  const sortedBooks = useMemo(
    () => [...books].sort((a, b) => a.titulo.localeCompare(b.titulo, 'es')),
    [books],
  )

  function handleSubmit(payload) {
    if (editingBook) {
      persist(
        books.map((b) =>
          b.id === editingBook.id ? { ...b, ...payload } : b,
        ),
      )
      setEditingBook(null)
      return
    }
    persist([...books, { id: newBookId(), ...payload }])
  }

  function handleDelete(id) {
    const ok = window.confirm('¿Eliminar este libro de la lista?')
    if (!ok) return
    persist(books.filter((b) => b.id !== id))
    if (editingBook?.id === id) setEditingBook(null)
  }

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>Biblioteca CRUD</h1>
          <p className="lead">
            Gestión de libros: alta, listado, edición y baja. Los datos se guardan en el navegador (LocalStorage).
          </p>
        </div>
      </header>

      <main className="app-main">
        <section className="panel">
          <BookForm
            key={editingBook?.id ?? 'nuevo'}
            editingBook={editingBook}
            onSubmit={handleSubmit}
            onCancelEdit={() => setEditingBook(null)}
          />
        </section>

        <section className="panel">
          <h2 className="section-title">Catálogo ({books.length})</h2>
          <BookTable
            books={sortedBooks}
            onEdit={setEditingBook}
            onDelete={handleDelete}
          />
        </section>
      </main>

      <footer className="app-footer">
        <p>Proyecto académico — React + Vite + LocalStorage</p>
      </footer>
    </div>
  )
}
