import React, { useState } from "react";

function ChangeColor() {
 
  const [color, setColor] = useState("black");
  const changeTextColor = () => {
    setColor(color === "black" ? "red" : "black");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ color: color }}>Tiêu đề văn bản</h2>
      <button onClick={changeTextColor}>Thay đổi màu</button>
    </div>
  );
}

export default ChangeColor;
