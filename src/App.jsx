import React, { useState, useEffect } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [inputValue, setInputValue] = useState(() => {
    const savedInput = localStorage.getItem("Input:");
    return savedInput || "";
  });
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setCount((prevCount) => prevCount + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const handleStart = () => setIsRunning(true);
  const handleStop = () => setIsRunning(false);
  const handleReset = () => {
    setCount(0);
    setIsRunning(false);
  };

  const handleInputChange = (e) => {
    console.log("Input changed:", e.target.value);
    localStorage.setItem("Input:", e.target.value);
    setInputValue(e.target.value);
  };

  useEffect(() => {
    const handleInput = (event) => {
      console.log("Input changed:", event.target.value);
      localStorage.setItem("Input:", event.target.value);
    };

    const inputElement = document.querySelector("input");
    if (inputElement) {
      inputElement.addEventListener("input", handleInput);
    }

    return () => {
      if (inputElement) {
        inputElement.removeEventListener("input", handleInput);
      }
    };
  }, []);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        let results = await axios.get(
          "https://jsonplaceholder.typicode.com/todos/1"
        );
        setData(results.data);
        console.log("Fetched data:", results.data);
      } catch (error) {
        if (error.name !== "CanceledError") {
          setError(error.message);
          console.error("Error fetching data:", error);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return (
    <>
      <h1>Counter</h1>
      <div className="counter">
        <p>Count: {count}</p>
        <div>
          <button onClick={handleStart}>Start</button>
          <button onClick={handleStop}>Stop</button>
          <button onClick={handleReset}>Reset</button>
        </div>
      </div>
      <br />
      <input
        type="text"
        placeholder="Type here..."
        value={inputValue}
        onChange={handleInputChange}
      />
      <br />
      <div className="data">
        <h2>Data</h2>
        {loading && <p>Loading...</p>}
        {error && <p style={{ color: "red" }}>Error: {error}</p>}
        {data && (
          <div>
            <p>ID: {data.id}</p>
            <p>Title: {data.title}</p>
            <p>Completed: {data.completed ? "Yes" : "No"}</p>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
