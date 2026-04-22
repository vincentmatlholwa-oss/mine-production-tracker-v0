import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { useContext } from "react";
import { ProductionContext } from "../context/ProductionContext";

export default function Charts() {
  const { state } = useContext(ProductionContext);

  return (
    <BarChart width={500} height={300} data={state.entries}>
      <XAxis dataKey="date" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="ore" fill="#ffa500" />
      <Bar dataKey="waste" fill="#555" />
    </BarChart>
  );
}