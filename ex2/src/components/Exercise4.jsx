import { useReducer, useState } from "react";

/* ===== BƯỚC 1: ĐỊNH NGHĨA REDUCER ===== */
function reducer(state, action) {
  switch (action.type) {
    case "SET_TODO":
      return { ...state, todo: action.value };

    case "ADD":
      if (!state.todo.trim()) return state;
      return {
        todo: "",
        list: [...state.list, state.todo],
      };

    case "DELETE":
      return {
        ...state,
        list: state.list.filter((_, i) => i !== action.index),
      };

    default:
      return state;
  }
}

/* ===== BƯỚC 2: SỬ DỤNG useReducer ===== */
function Exercise4() {
  const [state, dispatch] = useReducer(reducer, {
    todo: "",
    list: [],
  });

  const [message, setMessage] = useState("");

  const handleAdd = () => {
    if (!state.todo.trim()) return;

    dispatch({ type: "ADD" });
    setMessage("✅ Thêm công việc thành công!");

    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Exercise 4 – Todo</h2>

        <div className="row">
          <input
            className="input"
            placeholder="Nhập công việc..."
            value={state.todo}
            onChange={(e) =>
              dispatch({ type: "SET_TODO", value: e.target.value })
            }
          />
          <button className="btn primary" onClick={handleAdd}>
            Thêm
          </button>
        </div>

        {/* THÔNG BÁO */}
        {message && <p className="alert success">{message}</p>}

        <ul className="list">
          {state.list.map((item, index) => (
            <li key={index}>
              {item}
              <button
                className="btn danger"
                onClick={() => dispatch({ type: "DELETE", index })}
              >
                Xóa
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Exercise4;
