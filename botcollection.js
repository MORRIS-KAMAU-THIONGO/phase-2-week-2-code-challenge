// 📂 src/components/BotCollection.js

import React from "react";
import BotCard from "./BotCard"; // Import the reusable card component
import "./BotCollection.css"; // Optional styling file (create it later if needed)

// ✅ The BotCollection component displays a grid of all available bots
//    It receives props from App.js:
//    - bots: list of all bot objects
//    - onAdd: function to handle adding a bot to the army
function BotCollection({ bots, onAdd }) {
  // ------------------- JSX RETURN -------------------
  return (
    <div className="bot-collection">
      <h2>Available Bots</h2>

      {/* Use .map() to loop through the bots array */}
      <div className="bot-grid">
        {bots.map((bot) => (
          <BotCard
            key={bot.id} // Each element in a list needs a unique key
            bot={bot} // Pass individual bot data to the BotCard component
            onClick={() => onAdd(bot)} // Handle click → add bot to army
          />
        ))}
      </div>
    </div>
  );
}

export default BotCollection;
