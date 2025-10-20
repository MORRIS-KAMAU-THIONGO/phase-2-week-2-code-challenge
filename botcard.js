// 📂 src/components/BotCard.js

import React from "react";
import "./BotCard.css"; // Optional styling file for consistent design

// ✅ The BotCard component displays info for one bot.
// It can be used in both BotCollection and YourBotArmy components.
function BotCard({ bot, onClick, onDelete }) {
  // Destructure the bot object for cleaner JSX
  const { name, health, damage, armor, bot_class, catchphrase, avatar_url } = bot;

  // ---------------- JSX RETURN ----------------
  return (
    <div className="bot-card" onClick={onClick}>
      {/* 🧠 Bot Avatar Image */}
      <img
        src={avatar_url}
        alt={name}
        className="bot-avatar"
      />

      {/* 🤖 Bot Name and Class */}
      <h3>{name}</h3>
      <p className="bot-class">Class: {bot_class}</p>

      {/* 💬 Catchphrase */}
      <p className="catchphrase">"{catchphrase}"</p>

      {/* ⚔️ Bot Stats Section */}
      <div className="bot-stats">
        <p>❤️ Health: {health}</p>
        <p>💥 Damage: {damage}</p>
        <p>🛡️ Armor: {armor}</p>
      </div>

      {/* ❌ Delete Button (only appears if delete handler is passed) */}
      {onDelete && (
        <button
          className="delete-btn"
          onClick={(e) => {
            e.stopPropagation(); // Prevent parent click event
            onDelete(bot);
          }}
        >
          ❌
        </button>
      )}
    </div>
  );
}

export default BotCard;
