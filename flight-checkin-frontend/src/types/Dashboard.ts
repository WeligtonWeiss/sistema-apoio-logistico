export interface SeatDashboardResponse {
  seatCode: string
  passengerName: string
  mealName: string
  notes: string
}

export interface MealCountResponse {
  mealName: string
  quantity: number
}

export interface PassengerDashboardResponse {
  passengerName: string
  seatCode: string
  mealName: string
  notes: string
}

export interface DashboardInsightResponse {
  mostPopularMeal: string
  mostPopularMealCount: number
  noMealPercentage: number
  mealsSaved: number
}

export interface FlightDashboardResponse {
  flightId: number
  flightCode: string
  totalPassengers: number

  seats: SeatDashboardResponse[]

  mealCounts: MealCountResponse[]

  passengers: PassengerDashboardResponse[]

  insights: DashboardInsightResponse
}