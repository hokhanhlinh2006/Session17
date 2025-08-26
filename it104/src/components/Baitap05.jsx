import React, { useState } from "react";

function Form() {
  const [title, setTitle] = useState("");

  const handleChange = (event) => {
    setTitle(event.target.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <input
        type="text"
        placeholder="Nhập tiêu đề"
        value={title}
        onChange={handleChange}
        style={{
          padding: "8px",
          borderRadius: "5px",
          border: "1px solid #ccc",
          marginBottom: "10px",
        }}
      />

      <p>{title || "Đang nhập tiêu đề"}</p>
    </div>
  );
}

export default Form;
