import { useState, useEffect } from "react";

function MovementFrom({addMovement,
  updateMovement,
  editing,
  setEditing,}) {
    const [form, setForm] = useState ({
        type: "expense",
        amount: "",
        description: "",
    });

    console.log(updateMovement);
    
    useEffect(() => {
    if (editing) {
        setForm(editing);
    }
    }, [editing]);

    const handleSubmit = (e) =>{
        e.preventDefault();

        if(!form.amount && !form.description) return;

        if(editing){
            updateMovement({
                ...form,
                amount: Number(form.amount),
            });
            setEditing(null)
        } else {
            addMovement({
                ...form,
                id: Date.now(),
                amount: Number(form.amount)
            })
        }
        

        setForm({
            type: "expense",
            amount: "",
            description : "",
        })
    }

    return(
    <form onSubmit={handleSubmit} className="space-y-3">

        <select
            className="w-full p-2 border rounded-lg"
            value={form.type}
            onChange={(e) =>
            setForm({ ...form, type: e.target.value })
            }
        >
            <option value="income">Ingreso</option>
            <option value="expense">Gasto</option>
        </select>

        <input
            className="w-full p-2 border rounded-lg"
            type="number"
            placeholder="Monto"
            value={form.amount}
            onChange={(e) =>
            setForm({ ...form, amount: e.target.value })
            }
        />

        <input
            className="w-full p-2 border rounded-lg"
            type="text"
            placeholder="Descripción"
            value={form.description}
            onChange={(e) =>
            setForm({ ...form, description: e.target.value })
            }
        />

       <button
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        type="submit"
        >
        {editing ? "Actualizar" : "Agregar movimiento"}
        </button>

        </form>
    );
        
}
export default MovementFrom;