import { useState } from "react";
import "./calculator.css"

const Calculator = () => {
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState("");

  // Append button values to input
  const handleClick = (value) => {
    setInputValue((prev) => prev + value);
  };

  // Evaluate expression
  const handleEqual = () => {
    try {
      // eslint-disable-next-line no-eval
      const result = eval(inputValue); 
      setResult(result.toString());
    } catch (error) {
      setResult("Error");
    }
  };

  // Clear input
  const handleClear = () => {
    setInputValue("");
    setResult("");
  };

  return (
    <div className="container">
        <h1>React Calculator</h1>
       <input
        type="text"
        value={inputValue}
        readOnly
      />
       <p className="result">{result} </p>
      <div className="button-style">
        {/* First row */}
        <button onClick={() => handleClick("9")}>9</button>
        <button onClick={() => handleClick("8")}>8</button>
        <button onClick={() => handleClick("7")}>7</button>
        <button onClick={() => handleClick("+")}>+</button>

        {/* Second row */}
        <button onClick={() => handleClick("6")}>6</button>
        <button onClick={() => handleClick("5")}>5</button>
        <button onClick={() => handleClick("4")}>4</button>
        <button onClick={() => handleClick("-")}>-</button>

        {/* Third row */}
        <button onClick={() => handleClick("3")}>3</button>
        <button onClick={() => handleClick("2")}>2</button>
        <button onClick={() => handleClick("1")}>1</button>
        <button onClick={() => handleClick("*")}>*</button>

        {/* Fourth row */}
        <button onClick={handleClear}>C</button>
        <button onClick={() => handleClick("0")}>0</button>
        <button onClick={handleEqual}>=</button>
        <button onClick={() => handleClick("/")}>/</button>
      </div>
    </div>
    //   <input
    //     type="text"
    //     value={inputValue}
    //     readOnly
    //     style={{ width: "200px", height: "30px", textAlign: "right" }}
    //   />
    //   <h3>{result}</h3>
    //   <div className="button-style">
    //     {/* Number buttons */}
    //     {[1,2,3,4,5,6,7,8,9,0].map((num) => (
    //       <button key={num} onClick={() => handleClick(num.toString())}>
    //         {num}
    //       </button>
    //     ))}
    //     {/* Operator buttons */}
    //     {["+", "-", "*", "/"].map((op) => (
    //       <button key={op} onClick={() => handleClick(op)}>
    //         {op}
    //       </button>
    //     ))}
    //     <button onClick={handleEqual}>=</button>
    //     <button onClick={handleClear}>C</button>
    //   </div>
    // </div>
  );
};

export default Calculator;
