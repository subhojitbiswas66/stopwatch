import React, { useState } from "react";
import "./Stopwatch.css";

let timer = null;

const Stopwatch = () => {
  const [time, setTime] = useState({
    ms: 0,
    sec: 0,
    min: 0,
    hr: 0,
  });

  const startTimer = () => {
    if (!timer) {
      timer = setInterval(() => {
        setTime((prev) => {
          let { ms, sec, min, hr } = prev;

          ms += 10;

          if (ms === 1000) {
            ms = 0;
            sec++;
          }

          if (sec === 60) {
            sec = 0;
            min++;
          }

          if (min === 60) {
            min = 0;
            hr++;
          }

          return { ms, sec, min, hr };
        });
      }, 10);
    }
  };

  const stopTimer = () => {
    clearInterval(timer);
    timer = null;
  };

  const resetTimer = () => {
    clearInterval(timer);
    timer = null;
    setTime({ ms: 0, sec: 0, min: 0, hr: 0 });
  };

  return (
    <div className="stopwatch">
      <h2>Stopwatch</h2>

      <div className="time">
        {String(time.hr).padStart(2, "0")}:
        {String(time.min).padStart(2, "0")}:
        {String(time.sec).padStart(2, "0")}:
        {String(Math.floor(time.ms / 10)).padStart(2, "0")}
      </div>

      <div className="buttons">
        <button onClick={startTimer}>Start</button>
        <button onClick={stopTimer}>Stop</button>
        <button onClick={resetTimer}>Reset</button>
      </div>
    </div>
  );
};

export default Stopwatch;