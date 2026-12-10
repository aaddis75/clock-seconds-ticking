import React, { useState } from "react";
import Clock from "./Clock";

function App() {
  const [showClock, setShowClock] = useState(true);

  const toggleClock = () => {
    setShowClock(!showClock);
  };

  return (
    <div className="App">
      {showClock && <Clock />}
      <button className="clock-toggle" onClick={toggleClock}>Show clock</button>
    </div>
  );
}



export default App;
