import "./App.css";
import { AdvancedTreeView } from "./components/AdvancedTreeView";
import { initialData } from "./components/types";

function App() {
  return (
    <div className="app-container">
      <h5 className="app-title">Advanced Tree View</h5>
      <AdvancedTreeView data={initialData} />
    </div>
  );
}

export default App;
