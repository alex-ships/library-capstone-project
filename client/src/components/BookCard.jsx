import { Link } from 'react-router-dom'

function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className="book-card">
      <h3>{book.title}</h3>
      <p>by {book.author}</p>
      <p>{book.genre?.name}</p>
      <p>Available: {book.availableCopies} of {book.totalCopies}</p>
    </Link>
  )
}

export default BookCard