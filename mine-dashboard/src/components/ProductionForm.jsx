import { useState, useContext } from "react";
import { ProductionContext } from "../context/ProductionContext";

export default function ProductionForm() {
  const { dispatch } = useContext(ProductionContext);

  const [form, setForm] = useState({
    date: "",
    shift: "Day",
    ore: "",
    waste: "",
    grade: "",
    hours: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch({
      type: "ADD_ENTRY",
      payload: { ...form, id: Date.now() },
    });

    setForm({
      date: "",
      shift: "Day",
      ore: "",
      waste: "",
      grade: "",
      hours: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <input type="date" onChange={(e)=>setForm({...form,date:e.target.value})} />
      
      <select onChange={(e)=>setForm({...form,shift:e.target.value})}>
        <option>Day Shift</option>
        <option>Night Shift</option>
        <option>Weekend</option>
      </select>

      <input placeholder="Ore (t)" onChange={(e)=>setForm({...form,ore:e.target.value})}/>
      <input placeholder="Waste (t)" onChange={(e)=>setForm({...form,waste:e.target.value})}/>
      <input placeholder="Grade (%)" onChange={(e)=>setForm({...form,grade:e.target.value})}/>
      <input placeholder="Hours" onChange={(e)=>setForm({...form,hours:e.target.value})}/>

      <button type="submit">Add Entry</button>
    </form>
  );
}