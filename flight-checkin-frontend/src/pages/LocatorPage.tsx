import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import api from '../api/axios'

export function LocatorPage() {

  const [locator, setLocator] = useState('')

  const navigate = useNavigate()

  async function handleSubmit() {

    const response = await api.post('/checkin/start', {
      locator
    })

    console.log(response.data)

    localStorage.setItem('checkinId', response.data.id)

    localStorage.setItem('flightId', response.data.flightId)

    localStorage.setItem('checkinData', JSON.stringify(response.data))

    if (response.data.confirmed) {
      navigate('/confirm')
      return
    }

    navigate('/seat')
  }

  return (
    <div className="h-screen flex items-center justify-center bg-gray-900">

      <div className="bg-gray-800 p-10 rounded-2xl w-[500px]">

        <h1 className="text-4xl font-bold mb-8 text-center">
          Flight Check-in
        </h1>

        <p className="text-gray-300 mb-6">
          Insira o localizador do voo
        </p>

        <input
          value={locator}
          onChange={(e) => setLocator(e.target.value)}
          placeholder="ABC123"
          className="w-full p-4 rounded-xl bg-gray-700 mb-6"
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 hover:bg-blue-700 p-4 rounded-xl font-bold"
        >
          Continuar
        </button>

      </div>

    </div>
  )
}