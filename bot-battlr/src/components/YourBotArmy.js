import React from 'react';
import BotCard from './BotCard';

function YourBotArmy({ army, onRelease, onDelete }) {
  return (
    <div className="your-bot-army">
      <h2>Your Bot Army</h2>
      <div className="bot-grid">
        {army.map(bot => (
          <div key={bot.id} className="army-bot">
            <BotCard bot={bot} onClick={onRelease} />
            <button className="remove-btn" onClick={() => onRelease(bot)}>Remove from Army</button>
            <button className="delete-btn" onClick={() => onDelete(bot)}>X</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default YourBotArmy;
