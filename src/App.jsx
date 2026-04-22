import { Provider } from "react-redux";
import { store } from "./store";
import AddItem from "./features/inventory/AddItem";
import InventoryList from "./features/inventory/InventoryList";

function App() {
  return (
    <Provider store={store}>
      <h1>E-Inventory Masjid</h1>
      <AddItem />
      <InventoryList />
    </Provider>
  );
}

export default App;

