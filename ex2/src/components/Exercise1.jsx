import { useState } from "react";

function Exercise1() {
  const [quantity, setQuantity] = useState(0);

  const increase = () => {
    setQuantity(quantity + 1);
  };

  const decrease = () => {
    if (quantity > 0) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div>
      <h2>Exercise 1 - Quantity</h2>

      <button onClick={decrease}>-</button>

      <input
        type="number"
        value={quantity}
        onChange={(e) => {
          const value = Number(e.target.value);
          if (value >= 0) setQuantity(value);
        }}
      />

      <button onClick={increase}>+</button>
    </div>
  );
}

export default Exercise1;
