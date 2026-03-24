import { useState } from "react";

export default function Bowler() {
  const [balls, setBalls] = useState(0);
  const [runs, setRuns] = useState(0);
  const [six, setSix] = useState(0);
  const [four, setFour] = useState(0);
  const [noBall, setNoBall] = useState(0);
  const [wideBall, setWideBall] = useState(0);

  // ball update
  const updatedBalls = () => {
    const updatedBallss = balls + 1;
    setBalls(updatedBallss);
  };

  // set sixes
  const sixes = () => {
    const updateSix = six + 1;
    setSix(updateSix);
    setRuns(runs + 6);
    updatedBalls();
  };

  // set fours
  const fours = () => {
    const updateFour = four + 1;
    setFour(updateFour);
    setRuns(runs + 4);
    updatedBalls();
  };

  // set singles
  const singles = () => {
    setRuns(runs + 1);
    updatedBalls();
  };

  // set no ball
  const noBallHandler = () => {
    setNoBall(noBall + 1);
    setRuns(runs + 1);
  };

  // set wide ball
  const wideBallHandler = () => {
    setWideBall(wideBall + 1);
    setRuns(runs + 1);
  };

  return (
    <div>
      <h1>Bowler</h1>
      <p>Balls: {balls}</p>
      <p>Runs: {runs}</p>
      <p>Sixes: {six}</p>
      <p>Fours: {four}</p>
      <p>No Balls: {noBall}</p>
      <p>Wide Balls: {wideBall}</p>

      <div style={{ marginTop: "20px" }}>
        <button onClick={updatedBalls}>Ball Count</button>
        <button onClick={sixes}>Six</button>
        <button onClick={fours}>Four</button>
        <button onClick={singles}>Single</button>
        <button onClick={noBallHandler}>No Ball</button>
        <button onClick={wideBallHandler}>Wide Ball</button>
      </div>
    </div>
  );
}
