// src/App.js

import React, { useEffect, useState } from "react";
import BotCollection from "./components/BotCollection";
import YourBotArmy from "./components/YourBotArmy";
import "./App.css";

// App.js is the main component controlling all app logic
function App() {
  // ---------------- STATE VARIABLES ----------------
  // bots: all available bots fetched from the backend
  const [bots, setBots] = useState([]);

  // army: bots that the user has enlisted
  const [army, setArmy] = useState([]);

  // ---------------- FETCH DATA ----------------
  // Fetch bots from local JSON server once when the app loads
  useEffect(() => {
    fetch("http://localhost:8001/bots")
      .then((res) => res.json())
      .then((data) => setBots(data))
      .catch((err) => console.error("Failed to fetch bots:", err));
  }, []);

  // ---------------- EVENT HANDLERS ----------------

  //  Add a bot to the army if not already enlisted
  const handleAddToArmy = (bot) => {
    // Prevent duplicates
    if (!army.find((b) => b.id === bot.id)) {
      setArmy([...army, bot]);
    }
  };

  //Remove a bot from the army (but not from the backend)
  const handleReleaseBot = (bot) => {
    const updatedArmy = army.filter((b) => b.id !== bot.id);
    setArmy(updatedArmy);
  };

  // delete a bot permanently (from backend + army)
  const handleDeleteBot = (bot) => {
    // Delete from backend using DELETE method
    fetch(`http://localhost:8001/bots/${bot.id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (res.ok) {
          // Remove from both bot list and army
          setBots(bots.filter((b) => b.id !== bot.id));
          setArmy(army.filter((b) => b.id !== bot.id));
        }
      })
      .catch((err) => console.error("Failed to delete bot:", err));
  };

  // ---------------- UI RENDER ----------------
  return (
    <div className="App">
      <h1>Bot Battlr</h1>
      {/* Your enlisted bots */}
      <YourBotArmy
        army={army}
        onRelease={handleReleaseBot}
        onDelete={handleDeleteBot}
      />

      {/* All available bots */}
      <BotCollection bots={bots} onAdd={handleAddToArmy} />
    </div>
  );
}

export default App;
