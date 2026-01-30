import { useReducer, useState } from "react";

/* ===== BƯỚC 1: ĐỊNH NGHĨA REDUCER ===== */
function reducer(state, action) {
  switch (action.type) {
    case "CHANGE":
      return { ...state, [action.field]: action.value };

    case "RESET":
      return { name: "", price: "", category: "" };

    default:
      return state;
  }
}

/* ===== BƯỚC 2: SỬ DỤNG useReducer ===== */
function Exercise3() {
  const [form, dispatch] = useReducer(reducer, {
    name: "",
    price: "",
    category: "",
  });

  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage("✅ Thêm sản phẩm thành công!");
    dispatch({ type: "RESET" });

    // Tự ẩn thông báo sau 3 giây
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Exercise 3 – Product</h2>

        <form className="form" onSubmit={handleSubmit}>
          <input
            className="input"
            placeholder="Tên sản phẩm"
            value={form.name}
            onChange={(e) =>
              dispatch({
                type: "CHANGE",
                field: "name",
                value: e.target.value,
              })
            }
          />

          <input
            className="input"
            placeholder="Giá"
            value={form.price}
            onChange={(e) =>
              dispatch({
                type: "CHANGE",
                field: "price",
                value: e.target.value,
              })
            }
          />

          <input
            className="input"
            placeholder="Danh mục"
            value={form.category}
            onChange={(e) =>
              dispatch({
                type: "CHANGE",
                field: "category",
                value: e.target.value,
              })
            }
          />

          <button className="btn success" type="submit">
            Lưu
          </button>
        </form>

        {/* THÔNG BÁO */}
        {message && <p className="alert success">{message}</p>}
      </div>
    </div>
  );
}

export default Exercise3;
