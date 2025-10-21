import React from 'react';
import BotCard from './BotCard';

function BotCollection({ bots, onEnlist }) {
  return (
    <div className="bot-collection">
      <h2>All Bots</h2>
      <div className="bot-grid">
        {bots.map(bot => (
          <BotCard key={bot.id} bot={bot} onEnlist={onEnlist} />
        ))}
      </div>
    </div>
  );
}

export default BotCollection;
