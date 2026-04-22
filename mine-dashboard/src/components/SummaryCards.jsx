import { useContext } from "react";
import { ProductionContext } from "../context/ProductionContext";

export default function SummaryCards() {
  const { state } = useContext(ProductionContext);

  const totalOre = state.entries.reduce((sum, e) => sum + Number(e.ore), 0);
  const totalWaste = state.entries.reduce((sum, e) => sum + Number(e.waste), 0);

  return (
    <div className="cards">
      <div className="card">Ore: {totalOre} t</div>
      <div className="card">Waste: {totalWaste} t</div>
      <div className="card">Entries: {state.entries.length}</div>
    </div>
  );
}