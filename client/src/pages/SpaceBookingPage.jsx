import { useState } from 'react'

const SPACES = [
  { id: 1, name: 'Room A (4 seats)' },
  { id: 2, name: 'Room B (6 seats)' },
  { id: 3, name: 'Quiet Corner (2 seats)' },
]

function SpaceBookingPage() {
  const [form, setForm] = useState({ spaceId: '', date: '', startTime: '', endTime: '' })
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.spaceId || !form.date || !form.startTime || !form.endTime) {
      setMessage('Please fill in every field.')
      return
    }
    setMessage('Booking request ready. The backend connection comes next week.')
  }

  return (
    <div>
      <h1>Book a study space</h1>
      <form onSubmit={handleSubmit}>
        <select name="spaceId" value={form.spaceId} onChange={handleChange}>
          <option value="">Select a study space</option>
          {SPACES.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
        <input type="date" name="date" value={form.date} onChange={handleChange} />
        <input type="time" name="startTime" value={form.startTime} onChange={handleChange} />
        <input type="time" name="endTime" value={form.endTime} onChange={handleChange} />
        <button type="submit">Request Booking</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  )
}

export default SpaceBookingPage