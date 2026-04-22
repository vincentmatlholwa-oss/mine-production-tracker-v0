import { useContext, useState } from "react";
import { ProductionContext } from "../context/ProductionContext";

export default function TargetSettings() {
  const { state, dispatch } = useContext(ProductionContext);

  const [targets, setTargets] = useState(state.targets);

  const saveTargets = () => {
    dispatch({ type: "SET_TARGETS", payload: targets });
  };

  return (
    <div className="card">
      <h2>Targets</h2>

      <input placeholder="Ore Target"
        onChange={(e)=>setTargets({...targets, ore: e.target.value})}/>
      
      <input placeholder="Waste Target"
        onChange={(e)=>setTargets({...targets, waste: e.target.value})}/>
      
      <input placeholder="Grade Target"
        onChange={(e)=>setTargets({...targets, grade: e.target.value})}/>

      <button onClick={saveTargets}>Save</button>
    </div>
  );
}