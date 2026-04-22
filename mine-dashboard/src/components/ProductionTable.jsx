import { useContext, useState } from "react";
import { ProductionContext } from "../context/ProductionContext";

export default function ProductionTable() {
  const { state, dispatch } = useContext(ProductionContext);
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState({ from: "", to: "" });

  const handleDelete = (id) => {
    dispatch({ type: "DELETE_ENTRY", payload: id });
  };

  const handleEdit = (entry) => {
    setEditId(entry.id);
  };

  const handleSave = (updated) => {
    dispatch({ type: "UPDATE_ENTRY", payload: updated });
    setEditId(null);
  };

  const filteredEntries = state.entries
    .filter(e => {
      if (!filter.from || !filter.to) return true;
      return e.date >= filter.from && e.date <= filter.to;
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="card">
      <h2>Production History</h2>

      {/* Date Filter */}
      <div className="filter">
        <input type="date" onChange={(e)=>setFilter({...filter,from:e.target.value})}/>
        <input type="date" onChange={(e)=>setFilter({...filter,to:e.target.value})}/>
      </div>

      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Shift</th>
            <th>Ore</th>
            <th>Waste</th>
            <th>Total</th>
            <th>Grade</th>
            <th>Hours</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredEntries.map(entry => {
            const total = Number(entry.ore) + Number(entry.waste);

            if (editId === entry.id) {
              return (
                <tr key={entry.id}>
                  <td><input defaultValue={entry.date} id="date"/></td>
                  <td><input defaultValue={entry.shift} id="shift"/></td>
                  <td><input defaultValue={entry.ore} id="ore"/></td>
                  <td><input defaultValue={entry.waste} id="waste"/></td>
                  <td>{total}</td>
                  <td><input defaultValue={entry.grade} id="grade"/></td>
                  <td><input defaultValue={entry.hours} id="hours"/></td>
                  <td>
                    <button onClick={() => {
                      handleSave({
                        id: entry.id,
                        date: document.getElementById("date").value,
                        shift: document.getElementById("shift").value,
                        ore: document.getElementById("ore").value,
                        waste: document.getElementById("waste").value,
                        grade: document.getElementById("grade").value,
                        hours: document.getElementById("hours").value,
                      });
                    }}>Save</button>
                  </td>
                </tr>
              );
            }

            return (
              <tr key={entry.id}>
                <td>{entry.date}</td>
                <td>{entry.shift}</td>
                <td>{entry.ore}</td>
                <td>{entry.waste}</td>
                <td>{total}</td>
                <td>{entry.grade}</td>
                <td>{entry.hours}</td>
                <td>
                  <button onClick={() => handleEdit(entry)}>Edit</button>
                  <button onClick={() => handleDelete(entry.id)}>Delete</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}