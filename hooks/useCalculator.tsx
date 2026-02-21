import { useEffect, useRef, useState } from "react";

enum Operator {
  Add = "+",
  Subtract = "-",
  Multiply = "x",
  Divide = "/",
}

export const useCalculator = () => {
  const [formula, setFormula] = useState<string>("0");
  const [number, setNumber] = useState<string>("0");
  const [prevNumber, setPrevNumber] = useState<string>("0");
  const lastOperator = useRef<Operator>(undefined);

  useEffect(() => {
    if (lastOperator.current) {
      const firstFormulaPart = formula.split(" ").at(0);
      setFormula(`${firstFormulaPart} ${lastOperator.current} ${number}`);
    } else {
      setFormula(number);
    }
  }, [number]);

  useEffect(() => {
    const subresult = calculateSubresult();

    setPrevNumber(`${subresult}`);
  }, [formula]);

  const deleteLastDigit = () => {
    if (
      number.length === 1 ||
      (number.length === 2 && number.startsWith("-"))
    ) {
      setNumber("0");
      return;
    }
    setNumber((prev) => prev.slice(0, -1));
  };
  const clean = () => {
    setNumber("0");
    setPrevNumber("0");
    setFormula("0");
    lastOperator.current = undefined;
  };

  const toggleSign = () => {
    if (number.includes("-")) {
      return setNumber(number.replace("-", ""));
    }

    setNumber("-" + number);
  };
  const buildNumber = (digit: string) => {
    console.log("buildNumber", digit);
    if (digit === "." && number.includes(".")) {
      return;
    }

    if (digit === "." && (number === "" || number === "0" || number === "-0")) {
      setNumber(number === "-0" ? "-0." : "0.");
      return;
    }

    if (number === "0" && digit !== ".") {
      setNumber(digit);
      return;
    }

    if (number.startsWith("0") && digit !== "." && !number.includes(".")) {
      setNumber(number.slice(1) + digit);
      return;
    }

    if (number === "-0" && digit !== ".") {
      setNumber("-" + digit);
      return;
    }

    if (number === "0" && digit === "0") return;

    setNumber((prev) => prev + digit);
  };

  const divideOperations = () => {
    setLastNumber();
    lastOperator.current = Operator.Divide;
  };

  const multiplyOperations = () => {
    setLastNumber();
    lastOperator.current = Operator.Multiply;
  };
  const addOperations = () => {
    setLastNumber();
    lastOperator.current = Operator.Add;
  };
  const subtractOperations = () => {
    setLastNumber();
    lastOperator.current = Operator.Subtract;
  };
  const setLastNumber = () => {
    if (number.endsWith(".")) {
      setPrevNumber(number.slice(0, -1));
    }
    setPrevNumber(number);
    setNumber("0");
  };
  const calculateSubresult = () => {
    const [firstValue, operation, SecondValue] = formula.split(" ");
    const num1 = Number(firstValue);
    const num2 = Number(SecondValue);

    if (isNaN(num2)) return num1;
    switch (operation) {
      case Operator.Add:
        return num1 + num2;
      case Operator.Subtract:
        return num1 - num2;
      case Operator.Multiply:
        return num1 * num2;
      case Operator.Divide:
        return num2 === 0 ? "Error" : num1 / num2;
      default:
        return;
    }
  };
  const calculateResult = () => {
    const result = calculateSubresult();
    setFormula(`${result}`);

    lastOperator.current = undefined;
    setPrevNumber("0");
  };
  return {
    formula,
    number,
    buildNumber,
    clean,
    toggleSign,
    deleteLastDigit,
    prevNumber,
    divideOperations,
    multiplyOperations,
    addOperations,
    subtractOperations,
    calculateResult,
  };
};
