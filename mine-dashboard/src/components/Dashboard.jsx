import { useContext } from "react";
import { ProductionContext } from "../context/ProductionContext";
import { calculateMTD, calculateProgress } from "../utils/calculations";

export default function Dashboard() {
  const { state } = useContext(ProductionContext);

  const mtd = calculateMTD(state.entries);

  const oreProgress = calculateProgress(mtd.ore, state.targets.ore);

  return (
    <div className="dashboard">

      <div className="card">
        <h3>MTD Total</h3>
        <p>{mtd.total} tons</p>
      </div>

      <div className="card">
        <h3>Ore Progress</h3>
        <div className="progress-bar">
          <div style={{width: `${oreProgress}%`}}></div>
        </div>
        <p>{oreProgress.toFixed(1)}%</p>
      </div>

      <div className="card">
        <h3>Avg Grade</h3>
        <p>{mtd.avgGrade.toFixed(2)}%</p>
      </div>

    </div>
  );
}