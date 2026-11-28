

import { useState, useEffect } from "react";
import { GameBoard, Keyboard } from "./components";
import { evaluateGuess } from "./wordleLogic";
import "./App.css";

const SOLUTION = "PLANT";

export default function App() {
  const [currentGuess, setCurrentGuess] = useState("");
  const [guesses, setGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState("playing");
  const [message, setMessage] = useState("");

  const [letterStatus, setLetterStatus] = useState({});

  function submitGuess() {
    if (gameStatus !== "playing") return;

    if (currentGuess.length !== 5) {
      setMessage("Enter a five-letter word.");
      return;
    }

    const feedback = evaluateGuess(
      currentGuess,
      SOLUTION
    );

    const newGuess = {
      word: currentGuess,
      feedback
    };

    const updatedGuesses = [...guesses, newGuess];

    setGuesses(updatedGuesses);
    setCurrentGuess("");
    setMessage("");

    // Update the virtual keyboard colors.
    const updatedStatus = { ...letterStatus };

    currentGuess.split("").forEach((letter, index) => {
      const status = feedback[index];
      const previous = updatedStatus[letter];

      const priority = {
        absent: 1,
        present: 2,
        correct: 3
      };

      if (
        !previous ||
        priority[status] > priority[previous]
      ) {
        updatedStatus[letter] = status;
      }
    });

    setLetterStatus(updatedStatus);

    if (currentGuess === SOLUTION) {
      setGameStatus("won");
      setMessage("Congratulations! You won!");
    } else if (updatedGuesses.length === 6) {
      setGameStatus("lost");
      setMessage(`The word was ${SOLUTION}.`);
    }
  }

  function handleKey(key) {
    if (gameStatus !== "playing") return;

    if (key === "ENTER") {
      submitGuess();
      return;
    }

    if (key === "BACKSPACE") {
      setCurrentGuess(previous => previous.slice(0, -1));
      setMessage("");
      return;
    }

    if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess(previous => previous + key);
      setMessage("");
    }
  }

  useEffect(() => {
    function handlePhysicalKey(event) {
      if (event.key === "Enter") {
        handleKey("ENTER");
      } else if (event.key === "Backspace") {
        handleKey("BACKSPACE");
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKey(event.key.toUpperCase());
      }
    }

    window.addEventListener("keydown", handlePhysicalKey);

    return () => {
      window.removeEventListener(
        "keydown",
        handlePhysicalKey
      );
    };
  });

  function restartGame() {
    setCurrentGuess("");
    setGuesses([]);
    setGameStatus("playing");
    setMessage("");
    setLetterStatus({});
  }

  return (
    <main className="game">
      <h1>WORDLE</h1>

      <p className="instructions">
        Guess the five-letter word in six tries.
      </p>

      <GameBoard
        guesses={guesses}
        currentGuess={currentGuess}
      />

      <p className="message" aria-live="polite">
        {message}
      </p>

      <Keyboard
        letterStatus={letterStatus}
        onKey={handleKey}
      />

      {gameStatus !== "playing" && (
        <button className="restart" onClick={restartGame}>
          Play Again
        </button>
      )}
    </main>
  );
}
