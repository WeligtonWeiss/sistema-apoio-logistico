import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import type { Meal } from '../types/Meal'

export function MealPage() {

  const navigate = useNavigate()
  const [meals, setMeals] = useState<Meal[]>([])
  const [selectedMealId, setSelectedMealId] = useState<number>()
  const [notes, setNotes] = useState('')

  useEffect(() => {
    loadMeals()
  }, [])

  async function loadMeals() {

    const response = await api.get('/meals')
    setMeals(response.data)
    const checkinData = localStorage.getItem('checkinData')

    if (checkinData) {
      const parsed = JSON.parse(checkinData)

      if (parsed.notes) {
        setNotes(parsed.notes)
      }

      if (parsed.meal) {
        const foundMeal = response.data.find((meal: Meal) => 
          meal.name === parsed.meal
        )

        if (foundMeal) {
          setSelectedMealId(foundMeal.id)
        }
      }
    }
  }

  async function handleContinue() {
    if (!selectedMealId) return

    const checkinId = localStorage.getItem('checkinId')

    await api.post(`/checkin/${checkinId}/meal`, 
      {
        mealId: selectedMealId,
        notes
      }
    )
    
    navigate('/confirm')
  }

  const selectedMeal = meals.find(meal => meal.id === Number(selectedMealId))

  return (

    <div className="min-h-screen bg-gray-900 flex justify-center items-center p-10">
      <div className="bg-gray-800 p-10 rounded-2xl w-[700px]">
        <h1 className="text-4xl font-bold mb-8">
          Seleção de Refeição
        </h1>

        <label className="block mb-2 text-gray-300">
          Escolha sua refeição
        </label>

        <select
          value={selectedMealId}
          onChange={(e) =>
            setSelectedMealId(
              Number(e.target.value)
            )
          }
          className="w-full p-4 rounded-xl bg-gray-700 mb-6">
          <option value="">
            Selecione
          </option>
          {
            meals.map(meal => (
              <option
                key={meal.id}
                value={meal.id}
              >
                {meal.name}
              </option>
            ))
          }
        </select>

        {
          selectedMeal && (
            <div className="bg-gray-700 p-6 rounded-xl mb-6">
              <h2 className="text-2xl font-bold mb-4">
                {selectedMeal.name}
              </h2>
              <p className="text-gray-300 leading-relaxed">
                {selectedMeal.description}
              </p>
            </div>
          )
        }

        <label className="block mb-2 text-gray-300">
          Observações alimentares
        </label>

        <textarea
          value={notes}
          onChange={(e) =>
            setNotes(e.target.value)
          }
          placeholder="Alergias, preferências, restrições..."
          className="w-full h-32 p-4 rounded-xl bg-gray-700 resize-none mb-8"
        />

        <button
          onClick={handleContinue}
          className="w-full bg-blue-600 hover:bg-blue-700 p-4 rounded-xl font-bold"
        >
          Continuar
        </button>

      </div>

    </div>
  )
}