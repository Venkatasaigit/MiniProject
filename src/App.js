import { useState } from "react";
import "./styles.css";

export default function App() {
  const [color, setColor] = useState("purple");
  const [showPassword, setShowPassword] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [count, setCount] = useState(0);

  return (
    <div
      className="App"
      style={{
        backgroundColor: color,
      }}
    >
      <div className={darkMode ? "container dark" : "container"}>
        <h1>Hello Sai Sandeep</h1>

        <p>Start editing to see some magic happen!</p>

        <div className="card">
          <h2>Color Toggler</h2>

          <button onClick={() => setColor("red")}>Red</button>
          <button onClick={() => setColor("blue")}>Blue</button>
          <button onClick={() => setColor("green")}>Green</button>
          <button onClick={() => setColor("purple")}>Purple</button>
        </div>
        <div className="card">
          <h2>🔐 Password Toggler</h2>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
          />

          <button onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "🙈 Hide" : "👁️ Show"}
          </button>
        </div>
        <div className="card">
          <h2>🌙 Dark / Light Mode</h2>

          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>
        <div className="card">
          <h2>🔢 Counter</h2>

          <h1>{count}</h1>

          <button onClick={() => setCount(count + 1)}>➕ Increase</button>

          <button onClick={() => setCount(count - 1)}>➖ Decrease</button>

          <button onClick={() => setCount(0)}>🔄 Reset</button>
        </div>
      </div>
    </div>
  );
}
