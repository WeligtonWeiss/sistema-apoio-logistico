import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import type { Seat } from '../types/Seat'

const rows = Array.from({ length: 10 }, (_, i) => i + 1)
const colsLeft = ['A', 'B', 'C']
const colsRight = ['D', 'E', 'F']

export function SeatPage() {

  const navigate = useNavigate()
  const [seats, setSeats] = useState<Seat[]>([])
  const [selectedSeat, setSelectedSeat] = useState<Seat | null>(null)

  useEffect(() => {
    loadSeats()
  }, [])

  async function loadSeats() {
    const flightId = localStorage.getItem('flightId')
    const checkinId = localStorage.getItem('checkinId')
    const response = await api.get(`/flights/${flightId}/checkin/${checkinId}/seats`
    )

    setSeats(response.data)

    const checkinData = localStorage.getItem('checkinData')

  if (checkinData) {
    const parsed = JSON.parse(checkinData)

    if (parsed.seatCode) {
      const foundSeat =
        response.data.find(
          (seat: Seat) =>
            seat.code === parsed.seatCode
        )

      if (foundSeat) {
        setSelectedSeat(foundSeat)
      }
    }
  }
  }

  async function confirmSeat() {
    if (!selectedSeat) return
    const checkinId = localStorage.getItem('checkinId')

    await api.post(`/checkin/${checkinId}/seat`, 
      {
        seatCode: selectedSeat.code
      }
    )

    navigate('/meal')
  }

  function getSeat(code: string) {

    return seats.find(
      seat => seat.code === code
    )
  }

  function renderSeat(code: string) {
    const seat = getSeat(code)

    if (!seat) {
      return (
        <div
          key={code}
          className="w-14 h-14"
        />
      )
    }

    const occupied = seat.occupied
    const selected = selectedSeat?.code === seat.code

    return (
      <button
        key={code}
        disabled={occupied}
        onClick={() => setSelectedSeat(seat)}
        className={`
          w-14 h-14 rounded-lg
          font-bold transition-all

          ${
            occupied
              ? 'bg-red-500 cursor-not-allowed'
              : ''
          }

          ${
            selected
              ? 'bg-green-500'
              : ''
          }

          ${
            !occupied && !selected
              ? 'bg-gray-700 hover:bg-gray-600'
              : ''
          }
        `}
      >
        {seat.code}
      </button>
    )
  }

  return (

    <div className="min-h-screen bg-gray-900 p-10">
      <h1 className="text-4xl font-bold mb-10 text-center">
        Seleção de Assentos
      </h1>
      <div className="flex flex-col items-center gap-4">
        {rows.map(row => (
          <div
            key={row}
            className="flex items-center gap-8"
          >

            <div className="flex gap-2">
              {
                colsLeft.map(
                  col => renderSeat(`${row}${col}`)
                )
              }
            </div>

            <div className="w-20 text-center text-gray-400">
              Corredor
            </div>

            <div className="flex gap-2">
              {
                colsRight.map(
                  col => renderSeat(`${row}${col}`)
                )
              }
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-10 gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-gray-700"></div>
          <span>Disponível</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-green-500"></div>
          <span>Selecionado</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-red-500"></div>
          <span>Ocupado</span>
        </div>
      </div>

      <div className="flex justify-center mt-10">
        <button
          onClick={confirmSeat}
          className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-bold"
        >
          Continuar
        </button>
      </div>
    </div>
  )
}