import { useState } from "react";
import { useLocation } from "react-router-dom";

function SecondPage() {
  const location = useLocation();
  const receivedName = location.state?.name || "";

  const [data, setData] = useState([]);

  const fetchData = async () => {
    const res = await fetch(
      "https://mdn.github.io/learning-area/javascript/apis/fetching-data/can-store/products.json"
    );
    const result = await res.json();
    setData(result);
  };

  return (
    <div>
      <h2>Second Page</h2>

      <input type="text" value={receivedName} readOnly />

      <button onClick={fetchData}>Fetch Products</button>

      {data.map((item, index) => (
        <div key={index}>
          <p>Name: {item.name}</p>
          <p>Price: £{item.price}</p>
        </div>
      ))}
    </div>
  );
}

export default SecondPage;
