import { useState } from "react";
function Password() {
  const [password, setPassword] = useState(false);

  return (
    <div>
      <input
        type={password ? "text" : "password"}
        placeholder="Enter Password"
      />

      <button onClick={() => setPassword(!password)}>
        {password ? "Hide" : "Show"}
      </button>
    </div>
  );
}

export default Password;
