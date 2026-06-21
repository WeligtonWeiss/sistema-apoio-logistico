import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export function ConfirmationPage() {
  const navigate = useNavigate();

  const [data, setData] = useState<any>();

  useEffect(() => {
    loadCheckin();
  }, []);

  async function loadCheckin() {
    const checkinId = localStorage.getItem("checkinId");
    const response = await api.get(`/checkin/${checkinId}`);

    setData(response.data);
  }

  async function confirmCheckin() {
    const checkinId = localStorage.getItem("checkinId");

    await api.post(`/checkin/${checkinId}/confirm`);

    localStorage.removeItem("checkinId");
    localStorage.removeItem("flightId");
    localStorage.removeItem("checkinData");

    alert("Check-in realizado com sucesso!");

    navigate("/");
  }

  if (!data) return null;

  return (
    <div className="min-h-screen bg-gray-900 flex justify-center items-center p-10">
      <div className="bg-gray-800 p-10 rounded-2xl w-[700px]">
        <h1 className="text-4xl font-bold mb-8">Confirmar Check-in</h1>

        <div className="space-y-6">
          <div>
            <p className="text-gray-400">Passageiro</p>
            <p className="text-2xl font-bold">{data.passengerName}</p>
          </div>

          <div>
            <p className="text-gray-400">Voo</p>
            <p className="text-2xl font-bold">{data.flightCode}</p>
          </div>

          <div>
            <p className="text-gray-400">Assento</p>
            <p className="text-2xl font-bold">{data.seatCode}</p>
          </div>

          <div>
            <p className="text-gray-400">Refeição</p>
            <p className="text-2xl font-bold">{data.meal}</p>
          </div>

          <div>
            <p className="text-gray-400">Observações</p>
            <p className="text-lg">{data.notes || "Nenhuma"}</p>
          </div>
        </div>

        {!data.confirmed && (
          <button
            onClick={confirmCheckin}
            className="w-full mt-10 bg-green-600 hover:bg-green-700 p-4 rounded-xl font-bold"
          >
            Confirmar Check-in
          </button>
        )}
        {data.confirmed && (
          <div
            className="bg-green-700 p-4 rounded-xl
              mb-6 text-center font-bold
            "
          >
            Check-in confirmado com sucesso
          </div>
        )}
      </div>
    </div>
  );
}
