import React from "react";
import NameDisplay from "./components/Baitap01";
import Product from "./components/Baitap02";
import ChangeColor from "./components/Baitap03";  
import Toggle from "./components/Baitap04";       
import Form from "./components/Baitap05";         

function App() {
  return (
    <div style={{ padding: "20px" }}>
      {/* Bài 1 */}
      <NameDisplay />

      {/* Bài 2 */}
      <Product name="Coca Cola" price={1000} />
      <Product name="Pepsi" price={900} />

      {/* Bài 3 */}
      <ChangeColor />

      {/* Bài 4 */}
      <Toggle />

      {/* Bài 5 */}
      <Form />
    </div>
  );
}

export default App;
