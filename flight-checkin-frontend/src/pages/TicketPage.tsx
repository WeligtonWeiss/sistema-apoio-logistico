import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

export function TicketPage() {

  const [ticket, setTicket] = useState('')
  const navigate = useNavigate()

  async function handleSubmit() {

    const response = await api.post('/checkin/start', {
      ticketNumber: ticket
    })

    localStorage.setItem('checkinId', response.data.id)
    navigate('/seat')
  }

  return (
    <div className="h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-gray-800 p-10 rounded-2xl w-[500px]">
        <h1 className="text-3xl font-bold mb-6">
          Inserir Ticket
        </h1>

        <input
          className="w-full p-3 rounded bg-gray-700 mb-6"
          placeholder="Número do ticket"
          value={ticket}
          onChange={(e) => setTicket(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded font-bold"
        >
          Continuar
        </button>
      </div>
    </div>
  )
}