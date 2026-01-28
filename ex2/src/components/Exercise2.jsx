import { useState } from "react";

function Exercise2() {
  const [isShowModal, setIsShowModal] = useState(false);

  const handleConfirm = () => {
    alert("Xử lý đơn hàng thành công!");
    setIsShowModal(false);
  };

  return (
    <div>
      <h2>Exercise 2 - Modal</h2>

      <button onClick={() => setIsShowModal(true)}>
        Xử lý đơn hàng
      </button>

      {isShowModal && (
        <div style={{ border: "1px solid black", padding: 20, marginTop: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h3>Xác nhận</h3>
            <button onClick={() => setIsShowModal(false)}>X</button>
          </div>

          <p>
            Bạn có chắc chắn muốn duyệt đơn hàng này để chuyển sang bộ phận kho không?
          </p>

          <button onClick={handleConfirm}>Xác nhận</button>
          <button onClick={() => setIsShowModal(false)}>Hủy</button>
        </div>
      )}
    </div>
  );
}

export default Exercise2;
