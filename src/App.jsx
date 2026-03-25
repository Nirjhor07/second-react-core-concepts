import { Suspense } from "react";
import "./App.css";
import Bowler from "./Bowler";
import Friends from "./Friends";

const fetchFriends = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = res.json();
  return data;
};

function App() {
  // taking the api data and stored it into a variable
  const friendsData = fetchFriends();

  // most of the time we will use this
  const handleClick = () => {
    alert("im clicked");
  };

  // wrap function
  const addNumber = (num) => {
    const sum = num + 9;
    alert(sum);
  };
  return (
    <>
      <h2>React + Vite</h2>

      <Suspense fallback={<h1>hello there waiting..... </h1>}>
        <Friends friendsData={friendsData}></Friends>
      </Suspense>

      <Bowler></Bowler>

      <button onClick={handleClick}>Click me</button>

      {/* different type sometimes useful if we want to pass arguments  */}
      <button onClick={() => alert("im clicked2")}>Click me 2 </button>

      {/* wrap kore felbo using arrow function  */}
      <button onClick={() => addNumber(9)}>Click me to add numbers </button>
    </>
  );
}

export default App;
