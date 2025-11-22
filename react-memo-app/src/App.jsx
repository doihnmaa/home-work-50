import { useState, useCallback } from "react";
import HeavyCalculation from "./components/HeavyCalculation";
import UserList from "./components/UserList";

function App() {
  const [number, setNumber] = useState(10);
  const [count, setCount] = useState(0);

  const users = ["Аліса", "Олексій", "Катя", "Ігор"];

  const handleSelect = useCallback((user) => {
    console.log("Вибрано:", user);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Демонстрація мемоізації в React</h1>

      <button onClick={() => setCount(count + 1)}>
        Збільшити лічильник: {count}
      </button>

      <hr />

      <label>
        Введіть число для обчислення:
        <input
          type="number"
          value={number}
          onChange={(e) => setNumber(Number(e.target.value))}
        />
      </label>

      <HeavyCalculation number={number} />

      <hr />

      <h2>Список користувачів:</h2>
      <UserList users={users} onSelect={handleSelect} />
    </div>
  );
}

export default App;
