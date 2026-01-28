import { useState } from "react";

function Exercise3() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    alert("Thêm sản phẩm thành công!");
  };

  return (
    <div>
      <h2>Exercise 3 - Product Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Tên sản phẩm"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="price"
          placeholder="Giá"
          value={form.price}
          onChange={handleChange}
        />

        <input
          name="category"
          placeholder="Danh mục"
          value={form.category}
          onChange={handleChange}
        />

        <button type="submit">Lưu</button>
      </form>
    </div>
  );
}

export default Exercise3;
