import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

function BookDetail() {
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    setError(null)
    axios
      .get(`${import.meta.env.VITE_API_URL}/books/${id}`)
      .then((res) => setBook(res.data))
      .catch(() => setError('Book not found.'))
  }, [id])

  if (error) return <p>{error}</p>
  if (!book) return <p>Loading book...</p>

  return (
    <div>
      <Link to="/">Back to catalog</Link>
      <h1>{book.title}</h1>
      <p>by {book.author}</p>
      <p>Genre: {book.genre?.name}</p>
      <p>ISBN: {book.isbn}</p>
      <p>Available: {book.availableCopies} of {book.totalCopies}</p>
    </div>
  )
}

export default BookDetail