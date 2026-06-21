import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import type { FlightDashboardResponse } from "../types/Dashboard";

export default function DashboardPage() {
  const { flightId } = useParams();

  useEffect(() => {
    loadDashboard();
  }, []);

  const [data, setData] = useState<FlightDashboardResponse>();

  async function loadDashboard() {
    const response = await api.get(`/dashboard/flight/${flightId}`);

    setData(response.data);
  }

  if (!data) {
    return <div className="p-10">Carregando...</div>;
  }
  
  const seatMap = new Map();

  data.seats.forEach((seat) => {
    seatMap.set(seat.seatCode, seat);
  });

  const mealColors: Record<string, string> = {
    "Frango Grelhado": "bg-red-500",
    "Vegetariano": "bg-green-500",
    "Vegano": "bg-emerald-700",
    "Sem Lactose": "bg-blue-500",
    "Sem Glúten": "bg-indigo-500",
    "Infantil": "bg-orange-500",
    "Café da Manhã": "bg-purple-500",
    "Não desejo refeição": "bg-yellow-400",
  };


  const rows = 10;

  const cols = ["A", "B", "C", "D", "E", "F"];

  return (
    <div className="min-h-screen bg-slate-900 text-white p-10">
      <h1 className="text-4xl font-bold mb-2">Dashboard do Voo</h1>

      <p className="text-slate-300 mb-10">{data.flightCode}</p>

      <div className="grid grid-cols-4 gap-4 mb-10">
        <div className="bg-slate-800 rounded-xl shadow p-5">
          <h2 className="font-bold">Passageiros</h2>
          <p className="text-3xl mt-2">{data.totalPassengers}</p>
        </div>

        <div className="bg-slate-800 rounded-xl shadow p-5">
          <h2 className="font-bold">Refeição Líder</h2>
          <p className="mt-2">{data.insights.mostPopularMeal}</p>
          <p>{data.insights.mostPopularMealCount} pedidos</p>
        </div>

        <div className="bg-slate-800 rounded-xl shadow p-5">
          <h2 className="font-bold">Sem Refeição</h2>
          <p className="text-3xl mt-2">{data.insights.noMealPercentage.toFixed(1)}%</p>
        </div>

        <div className="bg-slate-800 rounded-xl shadow p-5">
          <h2 className="font-bold">Economia</h2>
          <p className="text-3xl mt-2">{data.insights.mealsSaved}</p>
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl shadow p-8 mb-10">
        <h2 className="text-2xl font-bold mb-6">Distribuição de Refeições</h2>
        <div className="space-y-2">
          {Array.from({ length: rows }, (_, i) => i + 1).map((row) => (
            <div key={row} className="flex gap-2 items-center">
              <span className="w-8 font-bold">{row}</span>

              {cols.map((col) => {
                const code = `${row}${col}`;
                const seat = seatMap.get(code);
                const color = seat
                  ? (mealColors[seat.mealName] ?? "bg-gray-400")
                  : "bg-gray-200";

                return (
                  <>
                    {col === "D" && <div className="w-10" />}
                    <div key={code} className="relative group">
                      <div className={`
                          w-10 h-10 rounded flex items-center justify-center
                          text-black text-xs font-bold cursor-pointer ${color}
                        `}
                      >
                        {" "}
                        {col}{" "}
                      </div>
                      {seat && (
                        <div className="
                            absolute hidden group-hover:block z-50
                            left-14 top-0 min-w-64 bg-slate-900 text-white border
                            border-slate-700 rounded-lg shadow-xl p-4
                          "
                        >
                          <div className="font-bold mb-3">
                            Informações do Passageiro
                          </div>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="font-semibold">Assento:</span>{" "}
                              {seat.seatCode}
                            </div>
                            <div>
                              <span className="font-semibold">Passageiro:</span>{" "}
                              {seat.passengerName}
                            </div>
                            <div>
                              <span className="font-semibold">Refeição:</span>{" "}
                              {seat.mealName}
                            </div>
                            {seat.notes && seat.notes.trim() !== "" && (
                              <div className="mt-3 pt-3 border-t border-slate-700">
                                <span className="font-semibold">Observações:</span>
                                <div className="mt-1 text-amber-300">{seat.notes}</div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl shadow p-6 mb-10">
        <h2 className="text-xl font-bold mb-4">Legenda</h2>

        <div className="flex gap-6 flex-wrap">
          {data.mealCounts.map((meal) => (
            <div key={meal.mealName} className="flex items-center gap-2">
              <div className={`w-5 h-5 rounded ${mealColors[meal.mealName] ?? "bg-slate-500"}`} />

              <span>{meal.mealName}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl shadow p-6 mb-10">
        <h2 className="text-xl font-bold mb-4">
          Quantidade por Refeição
        </h2>
        <table className="w-full text-slate-200">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left p-2">Refeição</th>
              <th className="text-left p-2">Quantidade</th>
            </tr>
          </thead>

          <tbody>
            {data.mealCounts.map((meal) => (
              <tr key={meal.mealName}>
                <td className="p-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded ${mealColors[meal.mealName] ?? "bg-slate-500"}`} />
                    {meal.mealName}
                  </div>
                </td>

                <td className="p-2">{meal.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-slate-800 rounded-xl shadow p-6">
        <h2 className="text-xl font-bold mb-4">Passageiros</h2>

        <table className="w-full text-slate-200">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left p-2">Nome</th>
              <th className="text-left p-2">Assento</th>
              <th className="text-left p-2">Refeição</th>
              <th className="text-left p-2">Observações</th>
            </tr>
          </thead>

          <tbody>
            {data.passengers.map((passenger) => (
              <tr key={passenger.passengerName}>
                <td className="p-2">{passenger.passengerName}</td>
                <td className="p-2">{passenger.seatCode}</td>
                <td className="p-2">{passenger.mealName}</td>
                <td className="p-2">{passenger.notes?.trim() ? passenger.notes : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
