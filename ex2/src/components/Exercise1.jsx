import { useReducer } from "react";

/* ===== BƯỚC 1: ĐỊNH NGHĨA REDUCER ===== */
function reducer(state, action) {
  switch (action.type) {
    case "INCREASE":
      return state + 1;
    case "DECREASE":
      return state > 0 ? state - 1 : state;
    case "SET":
      return action.value >= 0 ? action.value : state;
    default:
      throw new Error("Invalid action");
  }
}

/* ===== BƯỚC 2: SỬ DỤNG useReducer ===== */
function Exercise1() {
  const [quantity, dispatch] = useReducer(reducer, 0);

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">Exercise 1 – Quantity</h2>

        <div className="row">
          <button
            className="button"
            onClick={() => dispatch({ type: "DECREASE" })}
          >
            -
          </button>

          <input
            type="number"
            className="input"
            value={quantity}
            onChange={(e) =>
              dispatch({ type: "SET", value: Number(e.target.value) })
            }
          />

          <button
            className="button"
            onClick={() => dispatch({ type: "INCREASE" })}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}

export default Exercise1;
