// src/App.js
import React, { useState } from 'react';
import './App.css';

function App() {
  const [number, setNumber] = useState('');
  const [sum, setSum] = useState(null);
  const [steps, setSteps] = useState([]);

  const calculateSumOfDigits = (num) => {
    const numStr = Math.abs(num).toString();
    const digits = numStr.split('').map(Number);
    let total = 0;
    const calculationSteps = [];

    // Calculate sum
    digits.forEach((digit, index) => {
      total += digit;
      calculationSteps.push({
        digit,
        position: index + 1,
        cumulativeSum: total
      });
    });

    return { total, steps: calculationSteps };
  };

  const handleCalculate = () => {
    const num = parseInt(number);
    
    if (isNaN(num)) {
      alert('Please enter a valid number');
      return;
    }

    const result = calculateSumOfDigits(num);
    setSum(result.total);
    setSteps(result.steps);
  };

  const handleReset = () => {
    setNumber('');
    setSum(null);
    setSteps([]);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleCalculate();
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Sum of Digits Calculator</h1>
        <p className="subtitle">Calculate the sum of all digits in a number</p>
      </header>

      <main className="main-container">
        <div className="input-section">
          <div className="input-group">
            <label htmlFor="numberInput">Enter a Number:</label>
            <input
              id="numberInput"
              type="number"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="e.g., 12345"
              className="number-input"
            />
            <div className="button-group">
              <button onClick={handleCalculate} className="btn calculate-btn">
                Calculate Sum
              </button>
              <button onClick={handleReset} className="btn reset-btn">
                Reset
              </button>
            </div>
          </div>

          {sum !== null && (
            <div className="result-section">
              <div className="result-card">
                <h2>Result</h2>
                <div className="final-result">
                  <p>Number: <strong>{number}</strong></p>
                  <p className="sum-display">
                    Sum of digits = <span className="highlight">{sum}</span>
                  </p>
                </div>

                {steps.length > 0 && (
                  <div className="calculation-steps">
                    <h3>Step-by-Step Calculation:</h3>
                    <div className="steps-container">
                      {steps.map((step, index) => (
                        <div key={index} className="step-item">
                          <div className="step-header">
                            Step {index + 1}: Add digit {step.digit}
                          </div>
                          <div className="step-details">
                            <p>Digit at position {step.position}: {step.digit}</p>
                            <p>Cumulative sum: {step.cumulativeSum}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="explanation-section">
          <h3>How it Works:</h3>
          <div className="explanation">
            <p><strong>Formula:</strong> Sum = d₁ + d₂ + d₃ + ... + dₙ</p>
            <p>Where d₁, d₂, d₃, ..., dₙ are individual digits of the number</p>
            <div className="example">
              <p><strong>Example:</strong> 1234</p>
              <p>Digits: 1, 2, 3, 4</p>
              <p>Sum = 1 + 2 + 3 + 4 = <strong>10</strong></p>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>ReactJS Lab Program 2 - Sum of Digits Calculator</p>
      </footer>
    </div>
  );
}

export default App;