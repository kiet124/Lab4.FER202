import { useReducer, useState } from "react";

/* ===== REDUCER ===== */
function reducer(state, action) {
  switch (action.type) {
    case "OPEN_MODAL":
      return true;
    case "CLOSE_MODAL":
      return false;
    default:
      return state;
  }
}

function Exercise2() {
  const [isShowModal, dispatch] = useReducer(reducer, false);
  const [message, setMessage] = useState("");

  const handleConfirm = () => {
    setMessage("✅ Xử lý đơn hàng thành công!");
    dispatch({ type: "CLOSE_MODAL" });

    // Tự ẩn sau 3s (cô rất thích kiểu này)
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Exercise 2 – Modal</h2>

        <button className="btn primary" onClick={() => dispatch({ type: "OPEN_MODAL" })}>
          Xử lý đơn hàng
        </button>

        {/* THÔNG BÁO */}
        {message && <p className="alert success">{message}</p>}

        {/* MODAL */}
        {isShowModal && (
          <div className="modal">
            <p>Bạn có chắc chắn muốn duyệt đơn hàng?</p>

            <div className="actions">
              <button className="btn success" onClick={handleConfirm}>
                Xác nhận
              </button>
              <button
                className="btn danger"
                onClick={() => dispatch({ type: "CLOSE_MODAL" })}
              >
                Hủy
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Exercise2;
