import React, { useState } from "react";

function NameDisplay() {
  const [name, setName] = useState("Nguyễn Văn A");
  return (
    <div>
      <h2>Họ và tên: {name}</h2>
    </div>
  );
}

export default NameDisplay;
