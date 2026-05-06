import React, { useState } from "react";

function UseStateExample() {
  const [name, setName] = useState("Rishi");

  return (
    <div>
      <h2>Name: {name}</h2>
      <button onClick={() => setName("Bhanu")}>Change Name</button>
    </div>
  );
}

export default UseStateExample;