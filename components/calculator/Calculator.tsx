"use client";

import { useState } from "react";

const Calculator = () => {
  const [value1, setValue1] = useState<string>("");
  const [value2, setValue2] = useState<string>("");
  const [operator, setOperator] = useState<string>("");
  const [display, setDisplay] = useState<string>("");
  const [history, setHistory] = useState<string[]>([]);

  const handleValues = (val: string) => {
    if (!operator) {
      setValue1((prev) => prev + val);
      setDisplay((prev) => prev + val);
    } else {
      setValue2((prev) => prev + val);
      setDisplay((prev) => prev + val);
    }
  };

  const handleOperator = (op: string) => {
    if (!value1) return;
    setOperator(op);
    setDisplay((prev) => prev + op);
  };

  const handleResult = () => {
    const num1 = Number(value1);
    const num2 = Number(value2);
    let res = 0;

    switch (operator) {
      case "+":
        res = num1 + num2;
        break;
      case "-":
        res = num1 - num2;
        break;
      case "x":
        res = num1 * num2;
        break;
      default:
        return;
    }

    const combinedValue = `${value1 + operator + value2}=${res}`;
    if (res) {
      setHistory((prev) => [...prev, combinedValue]);
    }
    setDisplay(String(res));
    setValue1(String(res));
    setValue2("");
    setOperator("");
  };

  const handleClear = () => {
    setValue1("");
    setValue2("");
    setOperator("");
    setDisplay("");
  };

  return (
    <div className="calculator-main">
      <input
        className="display"
        value={history.map((item) => ` ${item} `)}
        readOnly
      />
      <input className="display" value={display} readOnly />

      <div className="buttons-section">
        <div className="buttons-row">
          <button onClick={() => handleValues("1")}>1</button>
          <button onClick={() => handleValues("2")}>2</button>
          <button onClick={() => handleValues("3")}>3</button>
          <button onClick={handleClear}>C</button>
        </div>

        <div className="buttons-row">
          <button onClick={() => handleValues("4")}>4</button>
          <button onClick={() => handleValues("5")}>5</button>
          <button onClick={() => handleValues("6")}>6</button>
          <button onClick={() => handleOperator("+")}>+</button>
        </div>

        <div className="buttons-row">
          <button onClick={() => handleValues("7")}>7</button>
          <button onClick={() => handleValues("8")}>8</button>
          <button onClick={() => handleValues("9")}>9</button>
          <button onClick={() => handleOperator("-")}>-</button>
        </div>

        <div className="buttons-row">
          <button onClick={() => handleValues("0")}>0</button>
          <button onClick={() => handleOperator("x")}>x</button>
          <button onClick={handleResult}>=</button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
