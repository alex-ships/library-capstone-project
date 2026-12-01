import { useState, useEffect } from 'react'
import axios from 'axios'
import BookCard from './BookCard.jsx'

function BookGrid({ search, genreId }) {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    const params = {}
    if (search) params.search = search
    if (genreId) params.genreId = genreId

    axios
      .get(`${import.meta.env.VITE_API_URL}/books`, { params })
      .then((res) => setBooks(res.data))
      .catch(() => setError('Could not load books. Is the backend running?'))
      .finally(() => setLoading(false))
  }, [search, genreId])

  if (loading) return <p>Loading books...</p>
  if (error) return <p>{error}</p>
  if (books.length === 0) return <p>No books found.</p>

  return (
    <div className="book-grid">
      {books.map((b) => (
        <BookCard key={b.id} book={b} />
      ))}
    </div>
  )
}

export default BookGrid