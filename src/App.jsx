import { useState, useEffect } from "react";
import MovementFrom from "./components/MovementFrom";
import Chart from "./components/Chart";

function App() {
  const [movements, setMovements] = useState(() => {
    const saved = localStorage.getItem("movements");
    return saved ? JSON.parse(saved) : [];
  });
  const [editing, setEditing] = useState(null);
  useEffect(() => {
    localStorage.setItem("movements", JSON.stringify(movements));
  }, [movements]);

  const addMovement = (movement) => {
    setMovements([movement, ...movements]);
  };

  const totalIncome = movements
    .filter((m) => m.type === "income")
    .reduce((acc, m) => acc + m.amount, 0);

  const totalExpense = movements
    .filter((m) => m.type === "expense")
    .reduce((acc, m) => acc + m.amount, 0);

  const balance = totalIncome - totalExpense;

  const deleteMovement = (id) =>{
    setMovements(movements.filter(m => m.id !== id));
  };

  const updateMovements = (update) =>{
    setMovements(
      movements.map(m =>
        m.id === update.id? update: m
    ))
  }
  
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">

        {/* HEADER */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            SmartBudget 💰
          </h1>
          <p className="text-gray-500">
            Controla tus ingresos y gastos fácilmente
          </p>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

          <div className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition">
            <p className="text-gray-500 text-sm">Ingresos</p>
            <h2 className="text-2xl font-bold text-green-600">
              ${totalIncome}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition">
            <p className="text-gray-500 text-sm">Gastos</p>
            <h2 className="text-2xl font-bold text-red-500">
              ${totalExpense}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition">
            <p className="text-gray-500 text-sm">Balance</p>
            <h2
              className={`text-2xl font-bold ${balance >= 0 ? "text-green-600" : "text-red-500"
                }`}
            >
              ${balance}
            </h2>
          </div>

        </div>

        {/* GRID PRINCIPAL */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* FORM */}
          <div className="bg-white p-5 rounded-2xl shadow">
            <h2 className="text-lg font-semibold mb-4">
              Agregar movimiento
            </h2>
            <MovementFrom 
              addMovement={addMovement} 
              updateMovement={updateMovements}
              editing={editing}
              setEditing={setEditing}/>
            </div>

          {/* LISTA */}
          <div className="bg-white p-5 rounded-2xl shadow">
            <h2 className="text-lg font-semibold mb-4">
              Movimientos
            </h2>

            {movements.length === 0 ? (
              <p className="text-gray-500">
                No hay movimientos aún
              </p>
            ) : (
              <ul className="space-y-3">
                {movements.map((m) => (
                  <li
                    key={m.id}
                    className="flex justify-between items-center border-b pb-2"
                  >
                    <div>
                      <p className="font-medium">{m.description}</p>
                      <span className="text-sm text-gray-500">
                        {m.type}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={
                          m.type === "income"
                            ? "text-green-600 font-bold"
                            : "text-red-500 font-bold"
                        }
                      >
                        ${m.amount}
                      </span>

                      {/* EDIT */}
                      <button
                        onClick={() => setEditing(m)}
                        className="text-blue-500 text-sm"
                      >
                        Editar
                      </button>

                      {/* DELETE */}
                      <button
                        onClick={() => deleteMovement(m.id)}
                        className="text-red-500 text-sm"
                      >
                        Eliminar
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

          </div>

        </div>

        <div className="mt-2 bg-white p-5 rounded-2xl shadow mb-6">
          <h2 className="text-lg font-semibold mb-4">
            Resumen financiero
          </h2>

          <Chart income={totalIncome} expense={totalExpense} />
        </div>

      </div>
    </div>
  );
}

export default App;