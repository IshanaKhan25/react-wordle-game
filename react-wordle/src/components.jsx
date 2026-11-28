

export function Tile({ letter, status }) {
  return (
    <div className={`tile ${status || ""}`}>
      {letter}
    </div>
  );
}

export function Row({ guess, feedback }) {
  const letters = guess.split("");

  return (
    <div className="row">
      {Array.from({ length: 5 }, (_, index) => (
        <Tile
          key={index}
          letter={letters[index] || ""}
          status={feedback?.[index]}
        />
      ))}
    </div>
  );
}

export function GameBoard({ guesses, currentGuess }) {
  return (
    <div className="board">
      {Array.from({ length: 6 }, (_, index) => {
        const submitted = guesses[index];

        const guess =
          submitted?.word ??
          (index === guesses.length ? currentGuess : "");

        const feedback = submitted?.feedback;

        return (
          <Row
            key={index}
            guess={guess}
            feedback={feedback}
          />
        );
      })}
    </div>
  );
}

const keyboardRows = [
  "QWERTYUIOP",
  "ASDFGHJKL",
  "ZXCVBNM"
];

export function Keyboard({ letterStatus, onKey }) {
  return (
    <div className="keyboard">
      {keyboardRows.map((row, rowIndex) => (
        <div className="keyboard-row" key={rowIndex}>
          {rowIndex === 2 && (
            <button onClick={() => onKey("ENTER")}>
              ENTER
            </button>
          )}

          {row.split("").map(letter => (
            <button
              key={letter}
              className={letterStatus[letter] || ""}
              onClick={() => onKey(letter)}
            >
              {letter}
            </button>
          ))}

          {rowIndex === 2 && (
            <button onClick={() => onKey("BACKSPACE")}>
              ⌫
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
