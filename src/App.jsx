import React, { useEffect, useState } from "react";
import BotCollection from "./components/BotCollection";
import YourBotArmy from "./components/YourBotArmy";
import "./App.css";

function App() {
  const [bots, setBots] = useState([]);
  const [army, setArmy] = useState([]);

  // Fetch all bots
  useEffect(() => {
    fetch("http://localhost:8001/bots")
      .then((res) => res.json())
      .then((data) => setBots(data))
      .catch((err) => console.error("Error fetching bots:", err));
  }, []);

  // Add bot to army (no duplicates)
  function handleEnlist(bot) {
    if (!army.find((b) => b.id === bot.id)) {
      setArmy([...army, bot]);
    }
  }

  // Release bot from army
  function handleRelease(bot) {
    setArmy(army.filter((b) => b.id !== bot.id));
  }

  // Delete bot permanently (from backend + frontend)
  function handleDelete(bot) {
    fetch(`http://localhost:8001/bots/${bot.id}`, {
      method: "DELETE",
    })
      .then(() => {
        setBots(bots.filter((b) => b.id !== bot.id));
        setArmy(army.filter((b) => b.id !== bot.id));
      })
      .catch((err) => console.error("Error deleting bot:", err));
  }

  return (
    <div className="App">
      <h1>🤖 Bot Battlr</h1>
      <YourBotArmy army={army} onRelease={handleRelease} onDelete={handleDelete} />
      <BotCollection bots={bots} onEnlist={handleEnlist} onDelete={handleDelete} />
    </div>
  );
}

export default App;
