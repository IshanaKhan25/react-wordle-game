

export function evaluateGuess(guess, solution) {
  const result = Array(5).fill("absent");
  const remaining = solution.split("");

  // First pass: mark exact letter-position matches.
  for (let i = 0; i < 5; i++) {
    if (guess[i] === solution[i]) {
      result[i] = "correct";
      remaining[i] = null;
    }
  }

  // Second pass: mark letters that exist elsewhere.
  for (let i = 0; i < 5; i++) {
    if (result[i] === "correct") continue;

    const matchIndex = remaining.indexOf(guess[i]);

    if (matchIndex !== -1) {
      result[i] = "present";
      remaining[matchIndex] = null;
    }
  }

  return result;
}
