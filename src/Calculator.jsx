import React, { useState } from "react";

function Calculator() {
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState([]);

  const calculateNotes = () => {
    let amt = parseFloat(amount);

    if (isNaN(amt) || amt <= 0) {
      alert("Please enter a valid amount greater than 0");
      return;
    }

    amt = parseFloat(amt.toFixed(2)); // round to 2 decimals

    const notes = [2000, 500, 200, 100, 50, 20, 10, 5, 1];
    const coins = [0.5, 0.25, 0.1, 0.05, 0.01];
    let breakdown = [];

    // Calculate notes
    notes.forEach(note => {
      let count = Math.floor(amt / note);
      if (count > 0) {
        breakdown.push(`${count} × ₹${note} note(s)`);
        amt = (amt - count * note).toFixed(2);
      }
    });

    // Calculate coins
    coins.forEach(coin => {
      let count = Math.floor(amt / coin);
      if (count > 0) {
        breakdown.push(`${count} × ₹${coin} coin(s)`);
        amt = (amt - count * coin).toFixed(2);
      }
    });

    if (breakdown.length === 0) {
      breakdown.push("No notes or coins needed.");
    }

    setResult(breakdown);
  };

  return (
    <div>
      <h2>Currency Denomination Calculator</h2>
      <input
        type="number"
        step="0.01"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Enter amount"
      />
      <button onClick={calculateNotes}>Calculate</button>

      <h3>Breakdown:</h3>
      <ul>
        {result.map((line, index) => (
          <li key={index}>{line}</li>
        ))}
      </ul>
    </div>
  );
}

export default Calculator;
