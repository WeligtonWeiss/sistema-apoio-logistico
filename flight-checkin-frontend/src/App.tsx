import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { LocatorPage } from './pages/LocatorPage'
import { SeatPage } from './pages/SeatPage'
import { MealPage } from './pages/MealPage'
import { ConfirmationPage } from './pages/ConfirmationPage'
import DashboardPage from './pages/DashboardPage'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<LocatorPage />}
        />

        <Route
          path="/seat"
          element={<SeatPage />}
        />

        <Route
          path="/meal"
          element={<MealPage />}
        />

        <Route
          path="/confirm"
          element={<ConfirmationPage />}
        />

        <Route
          path="/dashboard/:flightId"
          element={<DashboardPage />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App