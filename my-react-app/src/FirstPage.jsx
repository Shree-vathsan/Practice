import { useNavigate } from "react-router-dom";

function FirstPage() {
  const navigate = useNavigate();
  const name = "Shreevathsan";

  const goToSecond = () => {
    navigate("/second", { state: { name } });
  };

  return (
    <div>
      <h2>My Name is {name}</h2>
      <button onClick={goToSecond}>Go to Second Page</button>
    </div>
  );
}

export default FirstPage;
