import Dashboard from "./components/Dashboard";
import ProductionForm from "./components/ProductionForm";
import ProductionTable from "./components/ProductionTable";
import Charts from "./components/Charts";
import TargetSettings from "./components/TargetSettings";

function App() {
  return (
    <div className="layout">

      <header>
        <h1>⛏ Mine Control Dashboard</h1>
      </header>

      <div className="grid">

        <div className="left">
          <Dashboard />
          <Charts />
        </div>

        <div className="right">
          <ProductionForm />
          <TargetSettings />
        </div>

      </div>

      <ProductionTable />

    </div>
  );
}

export default App;