import { useState } from 'react'

const emptyForm = {
  titulo: '',
  autor: '',
  anioPublicacion: '',
  genero: '',
  isbn: '',
}

function valuesFromBook(editingBook) {
  if (!editingBook) return emptyForm
  return {
    titulo: editingBook.titulo ?? '',
    autor: editingBook.autor ?? '',
    anioPublicacion: String(editingBook.anioPublicacion ?? ''),
    genero: editingBook.genero ?? '',
    isbn: editingBook.isbn ?? '',
  }
}

export default function BookForm({
  editingBook,
  onSubmit,
  onCancelEdit,
}) {
  const [values, setValues] = useState(() => valuesFromBook(editingBook))
  const [error, setError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const titulo = values.titulo.trim()
    const autor = values.autor.trim()
    const genero = values.genero.trim()
    const isbn = values.isbn.trim()
    const anio = Number.parseInt(values.anioPublicacion, 10)

    if (!titulo || !autor || !genero || !isbn) {
      setError('Completa título, autor, género e ISBN.')
      return
    }
    if (!Number.isFinite(anio) || anio < 1000 || anio > new Date().getFullYear() + 1) {
      setError('El año de publicación debe ser un número válido (ej. 2020).')
      return
    }

    setError('')
    onSubmit({
      titulo,
      autor,
      anioPublicacion: anio,
      genero,
      isbn,
    })
    if (!editingBook) setValues(emptyForm)
  }

  return (
    <form className="book-form" onSubmit={handleSubmit} noValidate>
      <h2>{editingBook ? 'Editar libro' : 'Registrar libro'}</h2>
      {error ? <p className="form-error" role="alert">{error}</p> : null}

      <div className="form-grid">
        <label>
          Título
          <input
            name="titulo"
            value={values.titulo}
            onChange={handleChange}
            autoComplete="off"
            placeholder="Ej. Cien años de soledad"
          />
        </label>
        <label>
          Autor
          <input
            name="autor"
            value={values.autor}
            onChange={handleChange}
            autoComplete="off"
            placeholder="Ej. Gabriel García Márquez"
          />
        </label>
        <label>
          Año de publicación
          <input
            name="anioPublicacion"
            type="number"
            min="1000"
            max={new Date().getFullYear() + 1}
            value={values.anioPublicacion}
            onChange={handleChange}
            placeholder="1967"
          />
        </label>
        <label>
          Género
          <input
            name="genero"
            value={values.genero}
            onChange={handleChange}
            autoComplete="off"
            placeholder="Realismo mágico"
          />
        </label>
        <label className="span-2">
          ISBN
          <input
            name="isbn"
            value={values.isbn}
            onChange={handleChange}
            autoComplete="off"
            placeholder="978-3-16-148410-0"
          />
        </label>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn primary">
          {editingBook ? 'Guardar cambios' : 'Agregar libro'}
        </button>
        {editingBook ? (
          <button type="button" className="btn ghost" onClick={onCancelEdit}>
            Cancelar edición
          </button>
        ) : null}
      </div>
    </form>
  )
}
