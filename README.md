# Biblioteca CRUD

Aplicación web para gestionar un catálogo de **libros** con operaciones CRUD completas. Los datos persisten en el **navegador** mediante `localStorage` (no requiere base de datos ni servidor propio para desarrollo).

## Descripción

El sistema permite registrar libros con **cinco campos** por registro: título, autor, año de publicación, género e ISBN. Puedes ver la lista ordenada alfabéticamente por título, editar cualquier registro y eliminarlo con confirmación.

## Tecnologías utilizadas

| Área            | Tecnología        |
|-----------------|-------------------|
| Interfaz        | **React 19**      |
| Herramienta     | **Vite 8**        |
| Estilos         | **CSS** (propios) |
| Persistencia    | **LocalStorage** (API del navegador) |
| Lenguaje        | **JavaScript** (ES modules) |

## Funcionalidades

- **Crear:** formulario de alta con validación básica (campos obligatorios y año numérico coherente).
- **Consultar:** tabla responsive con todos los registros y contador en el encabezado de la sección.
- **Editar:** botón “Editar” carga el libro en el formulario; “Guardar cambios” actualiza el registro.
- **Eliminar:** botón “Eliminar” con diálogo de confirmación.
- Identificador interno único (`crypto.randomUUID`) por libro para distinguir registros aunque compartan datos.

## Instrucciones para ejecutar el proyecto

### Requisitos

- [Node.js](https://nodejs.org/) **18 o superior** (recomendado LTS).
- npm (incluido con Node).

### Pasos

```bash
# Clonar el repositorio (reemplaza por tu URL de GitHub)
git clone <URL_DEL_REPO>
cd examen_diagnostico_desarrollowebintegral

# Instalar dependencias
npm install

# Servidor de desarrollo (recarga en caliente)
npm run dev
```

Abre en el navegador la URL que muestra la terminal (por defecto suele ser `http://localhost:5173`).

### Compilar para producción

```bash
npm run build
npm run preview   # vista previa del build estático
```

## Evidencias o capturas de pantalla

Guarda aquí las capturas de tu sistema funcionando (lista, alta, edición, eliminación):

- Carpeta sugerida: `docs/evidencias/`
- Nombres de ejemplo: `01-lista.png`, `02-alta.png`, `03-edicion.png`, `04-eliminacion.png`

Puedes insertarlas en este README con sintaxis Markdown, por ejemplo:

```markdown
![Lista del catálogo](docs/evidencias/01-lista.png)
```

*(Sustituye por tus archivos reales después de tomar las capturas.)*

## Uso de inteligencia artificial

**Sí se utilizó IA** (asistente de código / modelo conversacional) para:

- Generar la estructura inicial del proyecto con Vite + React.
- Ayudar a organizar componentes (`BookForm`, `BookTable`), el servicio de `localStorage` y los estilos.
- Redactar y revisar este `README.md`.

La alumna o el alumno debe poder **explicar en sus palabras**: cómo fluye el estado en React (`books`, `editingBook`), cuándo se lee y escribe `localStorage`, y qué hace cada operación CRUD en el código.

## Estructura del código (resumen)

```
src/
  App.jsx              # Estado global de libros y orquestación CRUD
  App.css              # Estilos de layout y componentes
  main.jsx             # Punto de entrada React
  index.css            # Variables y reset ligero
  components/
    BookForm.jsx       # Formulario alta/edición
    BookTable.jsx      # Tabla y acciones por fila
  services/
    booksStorage.js    # Lectura/escritura en localStorage
```

## Licencia

Proyecto con fines educativos (UTEZ / examen diagnóstico).
