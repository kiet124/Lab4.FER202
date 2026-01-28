import { useState } from "react";

function Exercise4() {
  const [todo, setTodo] = useState("");
  const [list, setList] = useState([]);

  const addTodo = () => {
    if (todo.trim() === "") return;
    setList([...list, todo]);
    setTodo("");
  };

  const deleteTodo = (index) => {
    const newList = list.filter((_, i) => i !== index);
    setList(newList);
  };

  return (
    <div>
      <h2>Exercise 4 - Todo List</h2>

      <input
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        placeholder="Nhập công việc"
      />
      <button onClick={addTodo}>Thêm</button>

      <ul>
        {list.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => deleteTodo(index)}>Xóa</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Exercise4;
