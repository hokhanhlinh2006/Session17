function Product(props: { name: string; price: number }) {
  return <p>{props.name} - {props.price} $</p>;
}

function App() {
  return (
    <div>
      <Product name="Coca cola" price={1000} />
      <Product name="Pepsi" price={900} />
    </div>
  );
}

export default App;