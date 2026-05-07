export default function BookTable({ books, onEdit, onDelete }) {
  if (books.length === 0) {
    return (
      <div className="empty-state">
        <p>No hay libros registrados.</p>
        <p className="muted">Usa el formulario de arriba para agregar el primero.</p>
      </div>
    )
  }

  return (
    <div className="table-wrap">
      <table className="book-table">
        <caption className="sr-only">Lista de libros en la biblioteca</caption>
        <thead>
          <tr>
            <th>Título</th>
            <th>Autor</th>
            <th>Año</th>
            <th>Género</th>
            <th>ISBN</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b.id}>
              <td data-label="Título">{b.titulo}</td>
              <td data-label="Autor">{b.autor}</td>
              <td data-label="Año">{b.anioPublicacion}</td>
              <td data-label="Género">{b.genero}</td>
              <td data-label="ISBN" className="mono">{b.isbn}</td>
              <td className="actions">
                <button
                  type="button"
                  className="btn small"
                  onClick={() => onEdit(b)}
                >
                  Editar
                </button>
                <button
                  type="button"
                  className="btn small danger"
                  onClick={() => onDelete(b.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
