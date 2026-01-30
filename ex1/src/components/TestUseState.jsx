import React, { useReducer } from "react";

/* ===== REDUCER ===== */
function reducer(state, action) {
  switch (action.type) {
    case "SET_INPUT_USERNAME":
      return { ...state, inputUsername: action.value };
    case "SET_INPUT_AGE":
      return { ...state, inputAge: action.value };
    case "SUBMIT":
      return {
        ...state,
        username: state.inputUsername,
        age: state.inputAge,
      };
    default:
      throw new Error("Invalid action");
  }
}

function TestUseReducer() {
  const [state, dispatch] = useReducer(reducer, {
    username: "",
    age: "",
    inputUsername: "",
    inputAge: "",
  });

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Test useReducer Hook</h2>

        <input
          style={styles.input}
          placeholder="Username"
          value={state.inputUsername}
          onChange={(e) =>
            dispatch({ type: "SET_INPUT_USERNAME", value: e.target.value })
          }
        />

        <input
          style={styles.input}
          type="number"
          placeholder="Age"
          value={state.inputAge}
          onChange={(e) =>
            dispatch({ type: "SET_INPUT_AGE", value: e.target.value })
          }
        />

        <button
          style={styles.button}
          onClick={() => dispatch({ type: "SUBMIT" })}
        >
          Submit
        </button>

        {state.username && (
          <p style={styles.result}>
            👋 My name is <b>{state.username}</b>, age <b>{state.age}</b>
          </p>
        )}
      </div>
    </div>
  );
}

/* ===== INLINE STYLES ===== */
const styles = {
  container: {
    minHeight: "80vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f7fa",
  },
  card: {
    background: "#fff",
    padding: 20,
    borderRadius: 8,
    width: 350,
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    width: "100%",
    padding: 8,
    marginBottom: 10,
    borderRadius: 4,
    border: "1px solid #ccc",
  },
  button: {
    width: "100%",
    padding: 10,
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: 4,
    cursor: "pointer",
  },
  result: {
    marginTop: 15,
    textAlign: "center",
    background: "#e9f5ff",
    padding: 10,
    borderRadius: 4,
  },
};

export default TestUseReducer;
