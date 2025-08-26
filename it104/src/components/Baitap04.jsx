import React, { useState } from "react";

function Toggle() {
  const [isVisible, setIsVisible] = useState(false);

  const toggleTitle = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={toggleTitle}>
        {isVisible ? "Ẩn" : "Hiện"}
      </button>

      {isVisible && <h2>Tiêu đề văn bản</h2>}
    </div>
  );
}

export default Toggle;
