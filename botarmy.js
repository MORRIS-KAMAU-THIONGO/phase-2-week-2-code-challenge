// 📂 src/components/YourBotArmy.js

import React from "react";
import BotCard from "./BotCard"; // Reuse the same BotCard component
import "./YourBotArmy.css"; // Optional styling

// ✅ YourBotArmy displays all bots currently enlisted by the user
// Props:
// - army: list of enlisted bots
// - onRelease: function to remove a bot from the army
// - onDelete: function to permanently delete a bot
function YourBotArmy({ army, onRelease, onDelete }) {
  // ------------------- JSX RETURN -------------------
  return (
    <div className="your-bot-army">
      <h2>Your Bot Army 🪖</h2>

      {/* Display message if army is empty */}
      {army.length === 0 ? (
        <p className="empty-msg">No bots enlisted yet. Click a bot to add them!</p>
      ) : (
        // Display all bots in the army using the BotCard component
        <div className="army-grid">
          {army.map((bot) => (
            <BotCard
              key={bot.id}
              bot={bot}
              // Clicking the card will release the bot
              onClick={() => onRelease(bot)}
              // Delete button to permanently remove the bot
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default YourBotArmy;
