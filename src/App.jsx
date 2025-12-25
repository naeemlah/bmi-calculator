import { useState } from "react";
import "./App.css";

export default function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [status, setStatus] = useState("");
  const [bmi, setBmi] = useState(null);

  const calculateBmi = () => {
    if (!weight || !height) {
      alert("Please enter both weight and height!!!");
      return;
    }

    const heightInMeters = parseFloat(height) / 100;
    const rawBmi = parseFloat(weight) / (heightInMeters * heightInMeters);
    const bmiValue = parseFloat(rawBmi.toFixed(2));
    setBmi(bmiValue);

    let bmiStatus = "";
    if (bmiValue < 18.5) {
      bmiStatus = "underweight";
    } else if (bmiValue < 24.9) {
      bmiStatus = "Normal Weight";
    } else if (bmiValue < 29.9) {
      bmiStatus = "Overweight";
    } else {
      bmiStatus = "Obesity";
    }
    setStatus(bmiStatus);
  };

  return (
    <div className="app">
      <h1>BMI CALCULATOR</h1>
      <div className="container">
        <div className="input-container">
          <h3>Enter height in (cm)</h3>
          <input
            type="number"
            value={height}
            placeholder="Enter your height"
            onChange={(e) => {
              setHeight(e.target.value);
            }}
          />
        </div>
        <div className="input-container">
          <h3>Enter Weight in (kg)</h3>
          <input
            type="number"
            value={weight}
            placeholder="Enter your weight"
            onChange={(e) => {
              setWeight(e.target.value);
              // console.log(e.target.value);
            }}
          />
        </div>

        <button className="calc-btn" onClick={calculateBmi}>
          Calculate
        </button>

        {bmi && (
          <div className="result">
            <h3>Your BMI: {bmi}</h3>
            <h3>Status: {status}</h3>
          </div>
        )}
      </div>
    </div>
  );
}
