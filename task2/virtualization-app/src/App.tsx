import { VirtualList } from "./components/VirtualList";
import { RegularList } from "./components/RegularList";

function App() {
  return (
    <div>

      <h1>Virtualization Demo</h1>

      <h2>Virtualized List</h2>
      <VirtualList />

      <h2>Regular List</h2>
      <RegularList />

    </div>
  );
}

export default App;