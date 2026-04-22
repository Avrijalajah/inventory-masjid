import { useSelector } from "react-redux";

export default function InventoryList() {
  const items = useSelector((state) => state.inventory.items);

  return (
    <div>
      <h2>Daftar Barang</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} - {item.quantity}
          </li>
        ))}
      </ul>
    </div>
  );
}