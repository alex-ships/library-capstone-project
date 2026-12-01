import { Link } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext.jsx'

function Navbar() {
  const { readingList } = useReadingList()

  return (
    <nav>
      <Link to="/">Catalog</Link> |{' '}
      <Link to="/booking">Book a space</Link> |{' '}
      <Link to="/login">Log in</Link> |{' '}
      <Link to="/register">Register</Link> |{' '}
      <span>Reading list: {readingList.length}</span>
    </nav>
  )
}

export default Navbar