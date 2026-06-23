import { useState } from "react";
import "./App.css";

function App() {
  const [letter, setLetter] = useState("");
  const [result, setResult] = useState("");

  const checkLetter = () => {
    if (letter === "") {
      setResult("Enter a letter");
      return;
    }

    const ch = letter.toLowerCase();

    if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
      setResult("Vowel");
    } else {
      setResult("Consonant");
    }
  };

  return (
    <div className="box">
      <h1>Vowel Checker</h1>

      <input
        value={letter}
        maxLength="1"
        onChange={(e) => setLetter(e.target.value)}
        placeholder="Enter letter"
      />

      <button onClick={checkLetter}>Check</button>

      <h2>{result}</h2>
    </div>
  );
}

export default App;