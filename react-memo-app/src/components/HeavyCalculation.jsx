import { useMemo } from "react";

function heavyComputation(num) {
  console.log("Запускається важке обчислення...");
  let result = 0;
  for (let i = 0; i < 1_000_000_000; i++) {
    result += i % num;
  }
  return result;
}

export default function HeavyCalculation({ number }) {

  const computedValue = useMemo(() => {
    return heavyComputation(number);
  }, [number]);

  return (
    <div>
      <h2>Результат важкого обчислення:</h2>
      <p>{computedValue}</p>
    </div>
  );
}
