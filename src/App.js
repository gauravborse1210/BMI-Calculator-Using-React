import { useState } from "react";
import "./index";

export default function App() {
  const [weight, setWeight] = useState(50);
  const [height, setHeight] = useState(150);

  const meter = 0.01 * height;
  const BMI = weight / (meter * meter);
  const roundedBMI = Math.round(BMI * 10) / 10; //to convert number from float to integer if it is Integer with 0 in decimal ex= 29.0

  return (
    <main>
      <h1>bmi calculator</h1>
      <div className="input-section">
        <p class="slider-output">Weight: {weight} KG</p>
        <input
          className="input-slider"
          type="range"
          min={40}
          max={250}
          value={weight}
          onChange={(e) => setWeight(Number(e.target.value))}
        />

        <p class="slider-output">Height: {height} cm</p>
        <input
          className="input-slider"
          type="range"
          min={150}
          max={220}
          value={height}
          onChange={(e) => setHeight(Number(e.target.value))}
        />
      </div>

      <div className="output-section">
        <p>Your BMI is</p>
        <p className="output">
          {Number.isInteger(roundedBMI) ? roundedBMI : roundedBMI.toFixed(1)}
        </p>
      </div>
    </main>
  );
}
